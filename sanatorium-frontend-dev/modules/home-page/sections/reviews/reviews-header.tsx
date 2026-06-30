import { RewardShevronIcon } from '~/shared/icons';

export const ReviewHeader = () => (
	<div className="flex w-full justify-between flex-col gap-7 lg:flex-row">
		<h2 className="text-[42px]/tight font-semibold">
			<span className="text-primary">Отзывы</span>
			<br />
			наших клиентов
		</h2>
		<div className="text-lg flex gap-4">
			<RewardShevronIcon />
			<p>
				Оздоровление без лишних забот
				<br /> и потери времени
			</p>
		</div>
	</div>
);
