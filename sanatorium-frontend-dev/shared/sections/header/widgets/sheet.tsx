import { MenuIcon, X } from 'lucide-react';
import Link from 'next/link';

import {
	BackgroundImageCard,
	Button,
	Card,
	GenericWrapper,
	Sheet,
	SheetClose,
	SheetContent,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '~/shared/components';
import { InstagramIcon, TelegramIcon, WhatsUpIcon } from '~/shared/icons';
import { ForestBackground } from '~/shared/images';

import { contacts } from '~/lib/contacts';
import { cn } from '~/lib/utils';

import { ContactField, SocialButton } from '../../footer/components';
import { openingHours } from '../../footer/mocks/constants';
import { menuItems, popularSanatories } from './sheet.mock';

export const MainMenuSheet = () => (
	<Sheet>
		<SheetTrigger asChild>
			<Button className={cn('rounded-full p-3', 'lg:p-4')}>
				<MenuIcon size={16} />
			</Button>
		</SheetTrigger>
		<SheetContent
			side="top"
			className="flex flex-row max-h-dvh max-xs:rounded-t-none"
		>
			<GenericWrapper containerClassName="flex flex-row w-dvw">
				<div className="flex flex-col grow p-7 sm:p-6 sm:pr-0 sm:gap-10 sm:pb-20 xl:pl-11 max-xs:overflow-scroll">
					<SheetHeader className="items-end sm:items-start">
						<SheetTitle className="hidden">Главное меню</SheetTitle>
						<SheetClose asChild>
							<Button
								type="button"
								className="aspect-square p-1.5 rounded-full w-fit -ml-2.5"
								variant="ghost"
							>
								<X size={24} />
							</Button>
						</SheetClose>
					</SheetHeader>
					<div className="flex flex-col gap-4 xs:gap-10 xl:gap-16 sm:flex-row">
						<div className="flex flex-col gap-7">
							<div className="flex flex-col gap-4 sm:gap-10">
								<div className="flex flex-col gap-2.5 sm:gap-4">
									{menuItems.map(({ title, href }, i) => (
										<Link
											className="font-medium text-[22px]"
											key={i}
											href={href}
										>
											{title}
										</Link>
									))}
								</div>
								<div className="flex flex-col gap-2 h-auto">
									<ContactField
										className="text-lg"
										value={contacts.RU_PHONE_NUMBER}
									/>
									<ContactField
										className="text-lg"
										value={contacts.BY_PHONE_NUMBER}
									/>
									<ContactField className="text-lg" value={contacts.EMAIL} />
								</div>
							</div>
							<SheetFooter>
								<div className="flex items-center gap-1.5">
									<SocialButton
										href="#"
										className="p-3 h-auto w-auto"
										icon={<WhatsUpIcon height={18} width={18} />}
									/>
									<SocialButton
										href="#"
										className="p-3 h-auto w-auto"
										icon={<TelegramIcon height={18} width={18} />}
									/>
									<SocialButton
										href="#"
										className="p-3 h-auto w-auto"
										icon={<InstagramIcon height={18} width={18} />}
									/>
								</div>
							</SheetFooter>
						</div>
						<div className="flex flex-col gap-3 sm:gap-12">
							<div className="flex flex-col gap-2.5 sm:gap-3">
								<h2 className="text-[22px] font-semibold">
									Популярные санатории
								</h2>
								{popularSanatories.map(({ title, href }, i) => (
									<Link className="text-base" key={i} href={href}>
										{title}
									</Link>
								))}
							</div>
							<div className="flex flex-col h-auto">
								<div className="text-xs">
									ООО &quot;Санаториум&quot; <br />
									220123, Республика Беларусь, г. Минск
									<br /> ул. Веры Хоружей, д. 29, комната 309
								</div>
								<span className="text-gray-400 text-sm mt-0.5">
									{openingHours}
								</span>
							</div>
						</div>
					</div>
				</div>
				<BackgroundImageCard
					cardClassName="lg:max-w-[360px] xl:max-w-96 rounded-3xl hidden lg:block m-5"
					className="object-left"
					src={ForestBackground}
				>
					<Card className="h-full flex justify-end bg-transparent p-7 gap-8">
						<p className="text-white lg:text-2xl xl:text-[28px] font-medium">
							Здоровье и комфортный отдых — это просто!
						</p>
						<Button
							variant="inverted"
							className="text-xl w-fit px-6 py-4 rounded-2xl"
						>
							Подобрать путёвку
						</Button>
					</Card>
				</BackgroundImageCard>
			</GenericWrapper>
		</SheetContent>
	</Sheet>
);
