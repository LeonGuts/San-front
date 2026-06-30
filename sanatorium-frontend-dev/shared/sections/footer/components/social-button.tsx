import Link from 'next/link';
import { ComponentProps, FC, ReactElement } from 'react';

import { Button } from '~/shared/components';

import { cn } from '~/lib/utils';

interface SocialButtonProps extends ComponentProps<'button'> {
	href: string;
	icon?: ReactElement;
}

export const SocialButton: FC<SocialButtonProps> = ({
	href,
	icon,
	className,
}) => (
	<Button asChild className={cn('rounded-full p-4 aspect-square', className)}>
		<Link href={href}>{icon}</Link>
	</Button>
);
