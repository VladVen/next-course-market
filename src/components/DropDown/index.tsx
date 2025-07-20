'use client';
import React, { useMemo } from 'react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type Item = {
  label: string;
  action: () => void;
  hidden?: boolean;
};

type Props = {
  trigger?: React.ReactNode;
  label?: string;
  items?: Item[];
};

const DropDown = (props: Props) => {
  const { trigger, label, items } = props;

  const parsedItems = useMemo(
    () => items?.filter(item => !item.hidden),
    [items],
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="cursor-pointer">
        {trigger}
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {label && <DropdownMenuLabel>{label}</DropdownMenuLabel>}
        {label && <DropdownMenuSeparator />}
        {parsedItems &&
          parsedItems.map(item => (
            <DropdownMenuItem onClick={item.action} key={item.label}>
              {item.label}
            </DropdownMenuItem>
          ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default React.memo(DropDown);
