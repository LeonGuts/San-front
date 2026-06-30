'use client';

import { GenericWrapper } from '~/shared/components';

import { useIsMobile } from '~/lib/utils';

import {
	GenericCarousel,
	RecomendationCard,
	RecomendationCardProps,
} from '../../components';
import { RecomendationsHeader } from './recomendations-header';
import { recomendations } from './recomendations.mock';

const renderRecomendation = (
	item: RecomendationCardProps,
	key?: string | number
) => <RecomendationCard key={key} {...item} />;

export const RecomendationsSection = () => {
	const isMobile = useIsMobile();
	return (
		<GenericWrapper className="w-full bg-muted p-16 pt-20 pb-24">
			{isMobile ? (
				<div className="flex flex-col gap-10">
					<RecomendationsHeader />
					<div className="flex flex-col gap-5">
						{recomendations.map((recomendation, i) =>
							renderRecomendation(recomendation, i)
						)}
					</div>
				</div>
			) : (
				<GenericCarousel
					header={<RecomendationsHeader />}
					displayItemsCount={3}
					items={recomendations}
					renderItem={renderRecomendation}
					className="w-full"
					headerClassName="items-center lg:items-start"
				/>
			)}
		</GenericWrapper>
	);
};
