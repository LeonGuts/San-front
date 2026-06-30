import {
	AdvantageCard,
	AdvantageCardProps,
	GenericCarousel,
} from '~/modules/home-page/components';

import { GenericWrapper } from '~/shared/components';

import { cn } from '~/lib/utils';

import { ourAdvantages } from './advantages.config';

const renderItem = (item: AdvantageCardProps) => (
	<AdvantageCard className="h-full" {...item} />
);

export const AdvantagesSection = () => (
	<GenericWrapper containerClassName={cn('flex gap-6', 'md:flex-row')}>
		<GenericCarousel
			header={
				<h2 className="text-3xl sm:text-4xl font-semibold">
					Почему стоит обратиться к нам, а не тратить время на самостоятельный
					поиск
				</h2>
			}
			displayItemsCount={4}
			items={ourAdvantages}
			renderItem={renderItem}
		/>
	</GenericWrapper>
);
