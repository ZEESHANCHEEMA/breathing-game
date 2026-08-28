import { BasePage } from '#/components/common/BasePage';

export const Index = () => {
    return (
        <BasePage>
            <div className="flex-1 flex items-center justify-center text-white">
                Please access one of the feature pages passing query param
                "?route=" to be redirected to the page
            </div>
        </BasePage>
    );
};
