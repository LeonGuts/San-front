'use client';

import { Search } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

import {
	Button,
	Card,
	GenericSelect,
	GenericWrapper,
} from '~/shared/components';

import { cn, useIsMobileSm } from '~/lib/utils';

import { SearchFormModal } from '../../components/search-form-modal';
import { searchConfig } from './search-selects-config';

export const SearchSection = () => {
	const [isFormModalOpen, setIsFormModalOpen] = useState(false);
	const isMobileSm = useIsMobileSm();

	useEffect(() => {
		setIsFormModalOpen(false);
	}, [isMobileSm]);

	const handleOpenModal = useCallback(() => {
		if (!isMobileSm) return;
		setIsFormModalOpen(true);
	}, [setIsFormModalOpen, isMobileSm]);

	return (
		<GenericWrapper>
			<Card
				className={cn(
					'bg-primary w-full grid-cols-3 grid-rows-2 flex-row items-center justify-between rounded-3xl',
					'sm:grid lg:grid-cols-6 lg:gap-y-5 lg:max-xl:p-7 lg:max-xl:pt-5 xl:pl-12 xl:flex 2xl:gap-4 lg:gap-x-2.5 max-sm:p-3'
				)}
			>
				<p
					className={cn(
						'text-white text-lg leading-5',
						'lg:max-xl:col-span-full lg:max-xl:text-center sm:text-[22px]'
					)}
				>
					Онлайн подбор санатория
				</p>
				<div
					className={cn(
						'gap-3 grid grid-cols-2 grid-rows-2 col-span-2 row-span-2',
						'lg:gap-2.5 lg:row-span-1 lg:max-xl:col-span-5 lg:flex 2xl:gap-4 max-sm:hidden'
					)}
				>
					{searchConfig.map((searchSelectConfig, i) => (
						<GenericSelect {...searchSelectConfig} key={i} />
					))}
				</div>
				<Button
					variant="black"
					className={cn(
						'flex gap-2.5 rounded-2xl p-4 text-base col-start-1 row-start-2',
						'hover:bg-black',
						'lg:col-auto lg:row-auto'
					)}
					onClick={handleOpenModal}
				>
					<Search size={16} className="text-white" />
					Начать
				</Button>
			</Card>
			{isMobileSm && (
				<SearchFormModal
					isModalOpen={isFormModalOpen}
					setIsModalOpen={setIsFormModalOpen}
					formSelectConfig={searchConfig}
				/>
			)}
		</GenericWrapper>
	);
};
