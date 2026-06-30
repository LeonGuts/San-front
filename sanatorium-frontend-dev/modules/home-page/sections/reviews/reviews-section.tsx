'use client';

import { GenericWrapper } from '~/shared/components';

import { useIsMobileSm } from '~/lib/utils';

import { GenericCarousel } from '../../components';
import { ReviewHeader } from './reviews-header';
import { reviews } from './reviews.config';

const renderItem = (videoId: string, key?: string | number) => (
	<iframe
		key={key}
		width={408}
		height={230}
		className="rounded-2xl shrink-0"
		src={`https://www.youtube.com/embed/${videoId}?showInfo=1`}
	/>
);

export const ReviewSection = () => {
	const isMobile = useIsMobileSm();
	return isMobile ? (
		<div className="flex flex-col py-24 items-center bg-muted w-full gap-18">
			<GenericWrapper>
				<ReviewHeader />
			</GenericWrapper>
			<div className="w-full overflow-x-scroll flex flex-row gap-4 px-[calc((100%-384px)/2)]">
				{reviews.map((videoId, i) => renderItem(videoId, i))}
			</div>
		</div>
	) : (
		<GenericWrapper className="px-16 py-24 bg-muted">
			<GenericCarousel
				items={reviews}
				renderItem={renderItem}
				headerClassName="items-end lg:items-center"
				header={<ReviewHeader />}
			/>
		</GenericWrapper>
	);
};
