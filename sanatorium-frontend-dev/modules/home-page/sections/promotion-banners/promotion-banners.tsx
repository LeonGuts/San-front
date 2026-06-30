import Image from 'next/image';

import { GenericWrapper } from '~/shared/components';

import { cn } from '~/lib/utils';

import { PromotionCarousel } from '../../components';
import { bannersConfig } from './promotion-banners.config';

export const PromotionBannerSection = () => {
	const { promotionalCarouselConfig, promotionalBannerImage } = bannersConfig;

	return (
		<GenericWrapper>
			<div className="flex flex-col gap-13">
				<div
					className={cn(
						'flex flex-col justify-between gap-10',
						'sm:gap-8 xl:flex-row xl:gap-24'
					)}
				>
					<p className="max-w-56 text-xl">
						Без лишних забот и потери вашего времени
					</p>
					<h2
						className={cn(
							'text-3xl text-left basis-full font-semibold',
							'lg:text-4xl'
						)}
					>
						Мы не просто бронируем путевки, мы создаем ваш идеальный отдых с
						полным сопровождением
					</h2>
				</div>
				<div className="flex gap-6 flex-col xl:flex-row">
					<PromotionCarousel
						promotionalItems={promotionalCarouselConfig.items}
					/>
					<Image
						src={promotionalBannerImage}
						alt=""
						className="aspect-[5/4] object-bottom object-cover max-xl:w-full xl:aspect-[4.6/3] rounded-4xl sm:max-xl:hidden"
					/>
				</div>
			</div>
		</GenericWrapper>
	);
};
