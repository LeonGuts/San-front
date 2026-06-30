import { FC, PropsWithChildren } from 'react';

import { cn } from '~/lib/utils';

interface GenericWrapperProps extends PropsWithChildren {
	className?: string;
	containerClassName?: string;
}

export const GenericWrapper: FC<GenericWrapperProps> = ({
	children,
	className,
	containerClassName,
}) => (
	<div
		className={cn(
			'w-full flex justify-center overflow-hidden max-sm:px-3',
			className
		)}
	>
		<div
			className={cn(
				'w-full h-full max-w-[384px]',
				'sm:max-w-[672px] md:max-w-[680px] lg:max-w-[936px] xl:max-w-[1064px] 2xl:max-w-[1272px]',
				containerClassName
			)}
		>
			{children}
		</div>
	</div>
);
