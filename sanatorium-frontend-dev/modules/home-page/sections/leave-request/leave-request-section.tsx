import {
	BackgroundImageCard,
	Button,
	GenericWrapper,
	Input,
} from '~/shared/components';
import { Card, CardFooter } from '~/shared/components/card';
import { InstagramIcon, TelegramIcon, WhatsUpIcon } from '~/shared/icons';
import { LeaveRequestImage } from '~/shared/images';
import { SocialButton } from '~/shared/sections/footer/components';

import { cn } from '~/lib/utils';

export const LeaveRequestSection = () => (
	<GenericWrapper containerClassName={cn('flex flex-col gap-2.5')}>
		<BackgroundImageCard
			src={LeaveRequestImage}
			cardClassName={cn(
				'aspect-[1/1.7] w-full rounded-4xl',
				'xl:aspect-7/3 lg:aspect-2/1 lg:min-h-[500px] sm:aspect-[1/1.2]'
			)}
			className={cn(
				'flex flex-col justify-between p-[10px]',
				'lg:flex-row sm:p-15 lg:p-5'
			)}
			imageClassName="lg:object-[25%]"
		>
			<div
				className={cn(
					'flex flex-col items-center justify-between pb-8 px-[20px] pt-10',
					'max-xs:py-4 lg:max-w-2/5 lg:pl-10 lg:py-8 sm:items-start sm:pt-0 sm:px-0 sm:max-w-11/12'
				)}
			>
				<p
					className={cn(
						'font-semibold text-white text-3xl text-center pb-4',
						'sm:text-left sm:text-[42px]/none lg:pb-0 max-2xs:text-[26px]/none'
					)}
				>
					Доверьте нам заботу о вашем отдыхе!
				</p>
				<p
					className={cn(
						'font-medium text-white text-center',
						'2xl:max-w-3/5 md:text-2xl md:text-left sm:text-left sm:text-[22px]'
					)}
				>
					Поддержка и внимание на каждом этапе!
				</p>
			</div>
			<Card
				className={cn(
					'bg-primary/80 backdrop-blur-sm rounded-3xl overflow-hidden justify-between items-start gap-4 px-4 py-12',
					'max-xs:py-8 2xl:w-2/5 xl:w-3/7 lg:w-full lg:ml-10 lg:p-11 lg:gap-9 sm:px-12 sm:py-13 sm:gap-11'
				)}
			>
				<p
					className={cn(
						'text-white text-[22px]/none text-center font-semibold px-2',
						'sm:text-left sm:px-0 max-2xs:text-[18px]/none'
					)}
				>
					Оставьте заявку и мы подберем идеальный санаторий для вашего отдыха и
					лечения
				</p>
				<form className={cn('flex flex-col gap-2.5 px-4', 'sm:px-0')}>
					<Input
						type="text"
						placeholder="Ваше имя"
						className={cn('py-3', 'sm:py-4')}
					/>
					<Input
						type="tel"
						placeholder="Номер телефона"
						className={cn('py-3', 'sm:py-4')}
					/>
					<div
						className={cn(
							'flex flex-col items-center gap-2.5',
							'sm:flex-row sm:gap-3'
						)}
					>
						<Button
							variant="black"
							className={cn(
								'p-3 w-full rounded-xl border border-black grow',
								'hover:bg-transparent'
							)}
						>
							Оставить заявку
						</Button>
						<p
							className={cn(
								'text-white w-full text-center text-xs spacin grow',
								'sm:text-left'
							)}
						>
							Нажимая кнопку вы соглашаетесь с политикой конфиденциальности
						</p>
					</div>
				</form>
				<CardFooter className="flex gap-5">
					<p className="text-white max-2xs:text-xs text-base/[1]">
						Или напишите в удобный для вас мессенджер
					</p>
					<div className="flex items-center gap-1.5">
						<SocialButton href="#" icon={<WhatsUpIcon />} />
						<SocialButton href="#" icon={<TelegramIcon />} />
						<SocialButton href="#" icon={<InstagramIcon />} />
					</div>
				</CardFooter>
			</Card>
		</BackgroundImageCard>
	</GenericWrapper>
);
