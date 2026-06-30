import { StaticImageData } from 'next/image';

import { PromotionalItemType } from '~/modules/home-page/components';

import {
	PromotionalBannerImage,
	PromotionalCarouselBackground,
} from '~/shared/images';

type BannersConfigType = {
	promotionalCarouselConfig: { items: PromotionalItemType[] };
	promotionalBannerImage: string | StaticImageData;
};

export const bannersConfig: BannersConfigType = {
	promotionalCarouselConfig: {
		items: [
			{
				title: 'Майские праздники с пользой для здоровья',
				description:
					'Лучшие санатории, проверенные программы лечения, выгодные условия. Места ограничены!',
				actionButtonLabel: 'Подобрать путевку',
				imageSrc: PromotionalCarouselBackground,
			},
			{
				title: 'Майские праздники с пользой для здоровья',
				description:
					'Лучшие санатории, проверенные программы лечения, выгодные условия. Места ограничены!',
				actionButtonLabel: 'Подобрать путевку',
				imageSrc: PromotionalCarouselBackground,
			},
			{
				title: 'Майские праздники с пользой для здоровья',
				description:
					'Лучшие санатории, проверенные программы лечения, выгодные условия. Места ограничены!',
				actionButtonLabel: 'Подобрать путевку',
				imageSrc: PromotionalCarouselBackground,
			},
		],
	},
	promotionalBannerImage: PromotionalBannerImage,
};
