import {
	BackgroundImageCard,
	Button,
	GenericWrapper,
} from '~/shared/components';
import { Card } from '~/shared/components/card';
import { ForestBackground } from '~/shared/images';

import { cn } from '~/lib/utils';

export const AnswerQuestionsSection = () => (
	<GenericWrapper
		containerClassName={cn('flex flex-col gap-2.5', 'md:flex-row')}
	>
		<BackgroundImageCard
			src={ForestBackground}
			cardClassName={cn(
				'aspect-[1/1.4] rounded-4xl',
				'sm:max-lg:aspect-[1.2/1] lg:aspect-[1.8/1] xl:aspect-[2/1] 2xl:aspect-[2.5/1]'
			)}
			className={cn(
				'flex flex-col items-start p-5',
				'sm:justify-between sm:items-end lg:items-start'
			)}
			imageClassName="max-2xs:object-[40%] sm:max-lg:object-[90%] lg:object-right"
		>
			<Card
				className={cn(
					'bg-primary/80 backdrop-blur-sm lg:max-w-3xl rounded-3xl items-start gap-5 px-5 py-11',
					'sm:px-12 sm:py-13 max-2xs:py-6'
				)}
			>
				<p
					className={cn(
						'text-white text-[22px]/[1.2] font-semibold',
						'lg:max-xl:text-[42px]/[1] md:leading-10 sm:text-[2.5rem] sm:leading-11 xs:text-[26px]/[1]'
					)}
				>
					Ответьте на несколько простых вопросов, и мы подберем для вас лучшие
					варианты отдыха в санаториях Беларуси!
				</p>
				<div className="flex flex-col gap-3">
					<Button
						variant="black"
						className={cn(
							'text-lg p-3 rounded-xl border border-black',
							'hover:bg-transparent',
							'lg:p-4'
						)}
					>
						Ответить на вопросы
					</Button>
					<p className="max-w-60 text-white text-xs/[1.2]">
						Нажимая кнопку вы соглашаетесь с политикой конфиденциальности
					</p>
				</div>
			</Card>
			<div className={cn('self-stretch flex justify-start', 'sm:justify-end')}>
				<h3
					className={cn(
						'text-[22px]/[1] font-medium text-white pl-2.5 pt-4 max-w-4/5',
						'sm:max-lg:max-w-3/7 lg:max-w-1/3 xl:max-w-1/4'
					)}
				>
					Здоровье и комфортный отдых — это просто!
				</h3>
			</div>
		</BackgroundImageCard>
	</GenericWrapper>
);
