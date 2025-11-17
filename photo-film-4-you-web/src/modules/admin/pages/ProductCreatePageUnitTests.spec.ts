import { describe, it, expect, beforeEach, vi } from 'vitest';
import { mount, VueWrapper } from '@vue/test-utils';
import { createRouter, createMemoryHistory} from 'vue-router';
import type { Router } from "vue-router";
import ProductCreatePage from './ProductCreatePage.vue';
import { categoryService } from '@/modules/shared/services/categoryService';
import { adminProductService } from '@/modules/admin/services/adminProductService';

describe('ProductCreatePage - Proves unitàries', () => {
    let wrapper: VueWrapper;
    let router: Router;
    // Fem mocks de les categories perque les proves siguin independents del backend
    const mockCategories = [
        {
            id: 1,
            name: 'Càmeres',
            description: 'Càmeres fotogràfiques i de video',
            subcategories: [
                { id: 11, name: 'Càmeres fotogràfiques', description: 'Càmeres per fer fotos', subcategories: [] },
                { id: 12, name: 'Càmeres de vídeo', description: 'Càmeres per gravar videos', subcategories: [] },
            ],
        },
        {
            id: 2,
            name: 'Il·luminació',
            description: 'Equips iluminació',
            subcategories: [
                { id: 21, name: 'Focus', description: 'Focus d\'iluminació', subcategories: [] },
                { id: 22, name: 'Focus Led', description: 'Focus d\'iluminació tipus LED', subcategories: [] },
            ],
        },
    ];

    beforeEach(() => {
        router = createRouter({
            history: createMemoryHistory(),
            routes: [
                { path: '/', component: { template: '<div>Home</div>' } },
                { path: '/admin/products/create', component: ProductCreatePage },
            ],
        });

        vi.clearAllMocks();
        vi.spyOn(categoryService, 'getCategories').mockResolvedValue(mockCategories);
    });

    const mountComponent = async () => {
        wrapper = mount(ProductCreatePage, {
            global: {
                plugins: [router],
                stubs: {
                    NavBar: {
                        template: '<div class="navbar"><slot /></div>',
                        props: ['title', 'subtitle', 'showBackButton'],
                        emits: ['back'],
                    },
                },
            },
        });

        await wrapper.vm.$nextTick();
        await new Promise((resolve) => setTimeout(resolve, 0));
    };

    describe('Càrrega inicial de categories', () => {
        it('Invoca GET /categories i omple els selectors de categoria/subcategoria', async () => {
            await mountComponent();

            const categoryOptions = wrapper.find('#category').findAll('option');
            expect(categoryOptions).toHaveLength(mockCategories.length + 1);
            expect(categoryOptions[1]!.text()).toBe('Càmeres');
            expect(categoryOptions[2]!.text()).toBe('Il·luminació');

            const subcategorySelect = wrapper.find('#subcategory');
            expect(subcategorySelect.attributes('disabled')).toBeDefined();
        });
    });

    describe('Alta correcta', () => {
        it('Mostra un missatge avisant que el producte s\'ha registrat correctament i buida els camps', async () => {
            vi.spyOn(adminProductService, 'createProduct').mockResolvedValue(true);
            const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});

            await mountComponent();

            await wrapper.find('#name').setValue('Canon EOS R5');
            await wrapper.find('#description').setValue('Càmera professional de 45 megapíxels');
            await wrapper.find('#brand').setValue('Canon');
            await wrapper.find('#model').setValue('EOS R5');
            await wrapper.find('#category').setValue('1');
            await wrapper.vm.$nextTick();
            await wrapper.find('#subcategory').setValue('11');
            await wrapper.find('#price').setValue(45);

            await wrapper.find('form').trigger('submit.prevent');
            await wrapper.vm.$nextTick();

            expect(alertSpy).toHaveBeenCalledWith('Producte creat');

            expect((wrapper.find('#name').element as HTMLInputElement).value).toBe('');
            expect((wrapper.find('#description').element as HTMLTextAreaElement).value).toBe('');
            expect((wrapper.find('#brand').element as HTMLInputElement).value).toBe('');
            expect((wrapper.find('#model').element as HTMLInputElement).value).toBe('');

        });
    });

    describe('Camps obligatoris buits', () => {
        it('Marca els camps com a erronis i bloqueja l\'enviament quan el nom està buit', async () => {
            const createProductSpy = vi.spyOn(adminProductService, 'createProduct');

            await mountComponent();

            await wrapper.find('#description').setValue('Descripció vàlida del producte');
            await wrapper.find('#brand').setValue('Canon');
            await wrapper.find('#model').setValue('EOS R5');
            await wrapper.find('#category').setValue('1');
            await wrapper.find('#price').setValue(100);

            await wrapper.find('form').trigger('submit.prevent');
            await wrapper.vm.$nextTick();

            expect(wrapper.find('#name').classes()).toContain('error');
            expect(wrapper.text()).toContain('Camp obligatori');
            expect(createProductSpy).not.toHaveBeenCalled();
        });

        it('marca els camps com a erronis i bloqueja l\'enviament quan la descripció està buida', async () => {
            const createProductSpy = vi.spyOn(adminProductService, 'createProduct');

            await mountComponent();

            await wrapper.find('#name').setValue('Canon EOS R5');
            await wrapper.find('#brand').setValue('Canon');
            await wrapper.find('#model').setValue('EOS R5');
            await wrapper.find('#category').setValue('1');
            await wrapper.find('#price').setValue(100);

            await wrapper.find('form').trigger('submit.prevent');
            await wrapper.vm.$nextTick();

            expect(wrapper.find('#description').classes()).toContain('error');
            expect(wrapper.text()).toContain('Camp obligatori');
            expect(createProductSpy).not.toHaveBeenCalled();
        });
    });

    describe('Preu negatiu', () => {
        it('mostra un error de validació local i no s\'envia la petició', async () => {
            const createProductSpy = vi.spyOn(adminProductService, 'createProduct');

            await mountComponent();

            await wrapper.find('#name').setValue('Canon EOS R5');
            await wrapper.find('#description').setValue('Càmera professional de qualitat');
            await wrapper.find('#brand').setValue('Canon');
            await wrapper.find('#model').setValue('EOS R5');
            await wrapper.find('#category').setValue('1');
            await wrapper.find('#price').setValue(-50);

            await wrapper.find('form').trigger('submit.prevent');
            await wrapper.vm.$nextTick();

            expect(wrapper.find('#price').classes()).toContain('error');
            expect(wrapper.text()).toContain('El preu per dia no pot ser negatiu, 0 o superior a 1M');
            expect(createProductSpy).not.toHaveBeenCalled();
        });
    });

    describe('Selecció de categoria obligatòria', () => {
        it('bloqueja l\'alta i informa l\'usuari que ha de triar una categoria', async () => {
            const createProductSpy = vi.spyOn(adminProductService, 'createProduct');

            await mountComponent();

            await wrapper.find('#name').setValue('Canon EOS R5');
            await wrapper.find('#description').setValue('Càmera professional de qualitat');
            await wrapper.find('#brand').setValue('Canon');
            await wrapper.find('#model').setValue('EOS R5');
            await wrapper.find('#price').setValue(100);

            await wrapper.find('form').trigger('submit.prevent');
            await wrapper.vm.$nextTick();

            expect(wrapper.find('#category').classes()).toContain('error');
            expect(wrapper.text()).toContain('Camp obligatori');
            expect(createProductSpy).not.toHaveBeenCalled();
        });
    });

    describe('Preu amb decimals', () => {
        it('crea el producte correctament amb preu decimal i mostra missatge d\'èxit', async () => {
            vi.spyOn(adminProductService, 'createProduct').mockResolvedValue(true);
            const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});

            await mountComponent();

            await wrapper.find('#name').setValue('Sony A7III');
            await wrapper.find('#description').setValue('Càmera mirrorless de 24 megapíxels');
            await wrapper.find('#brand').setValue('Sony');
            await wrapper.find('#model').setValue('A7III');
            await wrapper.find('#category').setValue('1');
            await wrapper.vm.$nextTick();
            await wrapper.find('#subcategory').setValue('11');
            await wrapper.find('#price').setValue(125.99);

            await wrapper.find('form').trigger('submit.prevent');
            await wrapper.vm.$nextTick();

            expect(alertSpy).toHaveBeenCalledWith('Producte creat');
            expect((wrapper.find('#name').element as HTMLInputElement).value).toBe('');
        });
    });
});
