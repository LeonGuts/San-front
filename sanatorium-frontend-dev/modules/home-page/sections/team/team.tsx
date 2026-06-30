import { Avatar } from '@radix-ui/react-avatar';
import { ThumbsUp, Users } from 'lucide-react';
import Image from 'next/image';

import { BackgroundImageCard, GenericWrapper } from '~/shared/components';
import {
	ReviewPerson1,
	ReviewPerson2,
	ReviewPerson3,
	SanatoriesByRuImage,
	TwoAdultsImage,
	WorkSinceImage,
	WorldMapVectorImage,
} from '~/shared/images';

import { cn } from '~/lib/utils';

const avatars = [ReviewPerson1, ReviewPerson2, ReviewPerson3];

export const TeamSection = () => (
	<GenericWrapper className="pb-12">
		<div className={cn('w-full mx-auto pb-13', 'lg:max-w-4/5 xl:max-w-3/5')}>
			<h2 className={cn('text-3xl/[1] font-semibold', 'sm:text-[42px]')}>
				Мы — команда, которая заботится о вашем здоровье и комфорте.
			</h2>
			<p className="pt-7 text-lg/[1.2]">
				<span className="font-semibold">Наша миссия</span> — избавить вас от
				сложностей организации лечения и оздоровления в лучших санаториях
				Беларуси. Мы предлагаем индивидуальный подход, полное сопровождение и
				внимание к каждой детали, чтобы ваш отдых был легким, полезным и
				запоминающимся.
			</p>
		</div>
		<div
			className={cn(
				'flex flex-col gap-4 items-start',
				'sm:max-lg:grid sm:max-lg:grid-cols-2 lg:flex-row 2xl:items-end'
			)}
		>
			<div className={cn('max-h-[300px] w-full', 'sm:max-h-full')}>
				<BackgroundImageCard
					src={WorkSinceImage}
					className="p-6"
					imageClassName={cn('aspect-[1.27/1]', 'lg:aspect-[1/1.4]')}
				>
					<h3 className="text-4xl/[1] font-semibold mb-2">с 2016 года</h3>
					<p className={cn('max-w-4/9 text-lg/[1]', 'sm:max-w-full')}>
						успешно работаем в сфере отдыха и лечения
					</p>
				</BackgroundImageCard>
			</div>
			<div
				className={cn(
					'w-full py-8 rounded-4xl overflow-hidden bg-cover bg-center relative bg-[#B5EDA8]',
					'sm:max-lg:h-full sm:max-lg:flex sm:max-lg:flex-col sm:max-lg:justify-between'
				)}
			>
				<div className="mx-6 flex pb-16">
					{avatars.map((avatar, idx) => (
						<Avatar key={idx} className="not-first:ml-[-10px]">
							<div className="overflow-hidden w-[50px] h-[50px]  border-2 border-white rounded-full">
								<Image src={avatar} alt="" />
							</div>
						</Avatar>
					))}
					<Avatar className="not-first:ml-[-10px]">
						<div className="overflow-hidden w-[50px] h-[50px] flex items-center justify-center  border-2 border-white rounded-full bg-white">
							<ThumbsUp className="text-primary" />
						</div>
					</Avatar>
				</div>
				<div className="mx-6">
					<h3 className="text-4xl/[1] font-semibold mb-2 w-fit">1000+</h3>
					<p className="text-lg/[1] w-fit">довольных клиентов в месяц</p>
				</div>
			</div>
			<div className={cn('hidden w-full', '2xl:block')}>
				<BackgroundImageCard
					cardClassName="grow"
					imageProps={{ fill: true }}
					src={TwoAdultsImage}
				/>
			</div>
			<div className="w-full">
				<BackgroundImageCard
					src={SanatoriesByRuImage}
					cardClassName={cn('min-h-70 grow', 'sm:max-lg:h-full')}
					imageProps={{
						fill: true,
					}}
					className="p-6 text-white"
					imageClassName="object-[0%_10%]"
				>
					<h3 className="text-[42px] font-semibold w-fit">150</h3>
					<p
						className={cn(
							'text-lg/[1.2] max-w-4/9 font-medium w-fit',
							'sm:max-w-full'
						)}
					>
						санаториев Беларуси и России
					</p>
				</BackgroundImageCard>
			</div>
			<div className="w-full h-full rounded-4xl overflow-hidden grow bg-cover bg-center relative bg-white py-6">
				<div className={cn('flex gap-10', 'lg:gap-0 lg:flex-col')}>
					<div>
						<div className="ml-6 p-2 rounded-full bg-black w-fit">
							<Users size={20} color="white" />
						</div>
					</div>
					<div className="w-full">
						<Image src={WorldMapVectorImage} alt="" />
					</div>
				</div>
				<div className="px-6">
					<h3 className="text-4xl font-semibold mt-5">54000+</h3>
					<p className="text-lg/[1.2]">отдохнувших клиентов из России</p>
				</div>
			</div>
		</div>
	</GenericWrapper>
);
