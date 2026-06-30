import { ComponentProps, FC } from 'react';

import { cn } from '~/lib/utils';

interface ContactFieldProps extends ComponentProps<'span'> {
	value: string;
}

export const ContactField: FC<ContactFieldProps> = ({
	value,
	className,
	...props
}) => (
	<span className={cn('font-semibold text-xl', className)} {...props}>
		{value}
	</span>
);
