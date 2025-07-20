import React, { type ChangeEvent } from 'react';

import {
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';

import type { ControllerRenderProps, FieldValues } from 'react-hook-form';

type Props = ControllerRenderProps<FieldValues, string> &
  React.ComponentProps<'textarea'> & {
    description?: string;
    label?: string;
    wrapperClassName?: string;
  };

const FormTextArea = (props: Props) => {
  const {
    label,
    description,
    wrapperClassName,
    className,
    value,
    onChange,
    ...field
  } = props;

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const {
      target: { value: newValue },
    } = e;
    onChange(newValue);
  };

  return (
    <FormItem className={wrapperClassName}>
      {!!label && <FormLabel htmlFor={field.id}>{label}</FormLabel>}

      <FormControl>
        <Textarea
          {...field}
          onChange={handleChange}
          value={value}
          className={className}
        />
      </FormControl>

      {!!description && <FormDescription>{description}</FormDescription>}
      <FormMessage />
    </FormItem>
  );
};

export default React.memo(FormTextArea);
