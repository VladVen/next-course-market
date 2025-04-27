import React from 'react';


import {
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import SingleSelect from '@/components/ui/single-select';

import type { SelectItemType } from '@/types/selectItem';

import type { ControllerRenderProps, FieldValues } from 'react-hook-form';

type Props = ControllerRenderProps<FieldValues, string> & {
  description?: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  items: SelectItemType[];
};

const FormSelect = (props: Props) => {
  const { label, description, ...field } = props;

  return (
    <FormItem>
      {!!label && <FormLabel>{label}</FormLabel>}

      <FormControl>
        <SingleSelect {...field} />
      </FormControl>

      {!!description && <FormDescription>{description}</FormDescription>}
      <FormMessage />
    </FormItem>
  );
};

export default React.memo(FormSelect);
