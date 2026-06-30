import { Button, GenericWrapper } from '~/shared/components';
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from '~/shared/components/card';
import { InstagramIcon, Logo, TelegramIcon, WhatsUpIcon } from '~/shared/icons';

import { contacts } from '~/lib/contacts';
import { cn } from '~/lib/utils';

import { ContactField, FooterLinks, SocialButton } from './components';
import { openingHours } from './mocks/constants';
import { menuItems } from './mocks/menu-block.config';
import { usefulLinks } from './mocks/useful-links.mock';

export const Footer = () => (
	<GenericWrapper containerClassName="bg-gray mt-20 rounded-t-4xl p-5 flex gap-10 justify-between flex-wrap">
		<div
			className={cn('flex flex-col grow  pt-10  gap-5', 'lg:max-w-48 lg:pl-7')}
		>
			<Logo className="w-20 h-20" />
			<div className="flex flex-col gap-2.5">
				<span className="font-semibold text-lg">САНАТОРИУМ</span>
				<span className="text-sm">
					Здоровье и комфортный отдых — это просто!
				</span>
			</div>
			<Button className="p-4 text-xs font-semibold rounded-xl">
				Подобрать путевку
			</Button>
		</div>
		<div className={cn('flex gap-14  flex-wrap', 'lg:pt-10')}>
			<FooterLinks title="Меню" links={menuItems} linkClassName="text-sm" />
			<FooterLinks
				title="Полезные статьи"
				links={usefulLinks}
				linkClassName="underline text-gray-600 decoration-1 underline-offset-2 text-sm"
				containerClassName="md:max-w-72"
			/>
		</div>
		<Card className={cn('rounded-2xl gap-2.5 grow', 'xl:max-w-md')}>
			<CardHeader className="mb-2.5 mt-4">
				<CardTitle className="text-base font-normal">Контакты</CardTitle>
			</CardHeader>
			<CardContent
				className={cn(
					'flex  gap-9 items-start justify-between flex-wrap',
					'lg:flex-col'
				)}
			>
				<div className="flex flex-col gap-2">
					<ContactField value={contacts.RU_PHONE_NUMBER} />
					<ContactField value={contacts.BY_PHONE_NUMBER} />
					<ContactField value={contacts.EMAIL} />
				</div>
				<div className="flex items-center gap-1.5">
					<SocialButton href="#" icon={<WhatsUpIcon />} />
					<SocialButton href="#" icon={<TelegramIcon />} />
					<SocialButton href="#" icon={<InstagramIcon />} />
				</div>
			</CardContent>
			<CardDescription className="text-xs text-black font-medium">
				ООО &quot;Санаториум&quot; <br />
				220123, Республика Беларусь, г. Минск
				<br /> ул. Веры Хоружей, д. 29, комната 309
			</CardDescription>
			<CardFooter>
				<span className="text-gray-400 text-sm mt-0.5">{openingHours}</span>
			</CardFooter>
		</Card>
	</GenericWrapper>
);
