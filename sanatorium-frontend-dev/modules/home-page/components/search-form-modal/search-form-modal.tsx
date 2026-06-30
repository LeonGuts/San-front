import { Search } from 'lucide-react';
import { FC } from 'react';

import {
	Button,
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	GenericSelect,
	GenericSelectProps,
} from '~/shared/components';

import { cn } from '~/lib/utils';

interface SearchFormModalProps {
	isModalOpen: boolean;
	setIsModalOpen: (open: boolean) => void;
	formSelectConfig: GenericSelectProps[];
}

export const SearchFormModal: FC<SearchFormModalProps> = ({
	isModalOpen,
	setIsModalOpen,
	formSelectConfig,
}) => (
	<Dialog open={isModalOpen} onOpenChange={(open) => setIsModalOpen(open)}>
		<DialogContent className="px-5 py-10 gap-6 max-2xs:max-w-[calc(100%-24px)] max-w-[384px] rounded-[20px] bg-primary text-white border-none">
			<DialogHeader>
				<DialogTitle className="text-left text-[24px]/[0.9] font-semibold">
					Онлайн подбор санатория
				</DialogTitle>
			</DialogHeader>
			<form className="flex flex-col gap-2.5">
				{formSelectConfig.map((searchSelectConfig, i) => (
					<GenericSelect
						triggerClassName="p-3"
						{...searchSelectConfig}
						key={i}
					/>
				))}
				<Button
					variant="black"
					className={cn(
						'w-fit mt-4 flex gap-2.5 rounded-2xl py-4 px-6',
						'hover:bg-black'
					)}
				>
					<Search size={16} className="text-white" />
					Подобрать
				</Button>
			</form>
		</DialogContent>
	</Dialog>
);
