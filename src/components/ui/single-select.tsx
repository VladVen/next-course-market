import { memo } from 'react';

import type { SelectItemType } from '@/types/selectItem';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select';

type Props = {
  placeholder?: string;
  value: string;
  items: SelectItemType[];
  onChange: (value: string) => void;
  className?: string;
  disabled?: boolean;
};

const SingleSelect = (props: Props) => {
  const { onChange, value, items, placeholder, className, disabled } = props;
  return (
    <Select onValueChange={onChange} value={value} disabled={disabled}>
      <SelectTrigger className={className}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>

      <SelectContent>
        {items.map(item => (
          <SelectItem value={item.value} key={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default memo(SingleSelect);
