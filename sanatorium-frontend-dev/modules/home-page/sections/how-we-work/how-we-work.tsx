import { WorkPrincipleCard } from '~/modules/home-page/components';

import { GenericWrapper } from '~/shared/components';

import { cn } from '~/lib/utils';

import { sectionConfig } from './how-we-work.config';

export const HowWeWorkSection = () => (
	<GenericWrapper
		containerClassName={cn('flex flex-col py-10', '2xl:flex-row')}
	>
		<div className={cn('w-full relative pb-19', '2xl:pb-0 sm:w-1/3')}>
			<h2 className={cn('text-5xl font-bold', '2xl:sticky 2xl:top-0')}>
				Как мы работаем?
			</h2>
		</div>
		<div
			className={cn(
				'w-full grid grid-cols-1 gap-4',
				'lg:grid-cols-3 sm:grid-cols-2'
			)}
		>
			{sectionConfig.map((item, idx) => (
				<WorkPrincipleCard key={idx} {...item} />
			))}
		</div>
	</GenericWrapper>
);
