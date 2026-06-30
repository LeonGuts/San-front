import { MapPinIcon } from 'lucide-react';
import Link from 'next/link';

import { Button, GenericWrapper } from '~/shared/components';
import { Logo } from '~/shared/icons';

import { cn } from '~/lib/utils';

import { PhoneNumber } from './components';
import { MainMenuSheet } from './widgets';

export const Header = () => (
	<GenericWrapper
		className="sticky top-0 left-0 z-50 bg-background"
		containerClassName="w-full flex justify-between py-4"
	>
		<div className={cn('flex gap-4  items-center', 'lg:gap-11')}>
			<div className={cn('flex gap-2 items-center', ' lg:gap-4 ')}>
				<Logo className={cn('w-14 h-14', ' lg:w-20 lg:h-20')} />
				<span className={cn('text-xs font-semibold', 'lg:text-base')}>
					САНАТОРИУМ
				</span>
			</div>
			<Button asChild variant="gray" className={cn(' hidden ', 'md:flex')}>
				<Link href="#">
					<span>Популярные направления</span>
					<MapPinIcon
						className={cn('hidden text-primary', 'lg:block')}
						size={20}
					/>
				</Link>
			</Button>
		</div>
		<div className="flex gap-3.5 items-center">
			<PhoneNumber />
			<Button
				variant="black"
				className={cn('text-xs p-3', 'lg:text-md lg:p-4')}
			>
				Консультация
			</Button>
			<MainMenuSheet />
		</div>
	</GenericWrapper>
);
