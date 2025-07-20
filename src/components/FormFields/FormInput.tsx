import React, { type ChangeEvent } from 'react';

import { Eye, EyeOff } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

import { cn } from '@/lib/utils';

import type { ControllerRenderProps, FieldValues } from 'react-hook-form';

type Props = ControllerRenderProps<FieldValues, string> &
  React.ComponentProps<'input'> & {
    description?: string;
    label?: string;
    isPassword?: boolean;
    disableStep?: boolean;
    wrapperClassName?: string;
  };

const FormInput = (props: Props) => {
  const {
    label,
    description,
    wrapperClassName,
    type = 'text',
    className,
    value,
    onChange,
    isPassword,
    ...field
  } = props;

  const [showPassword, setShowPassword] = React.useState(false);

  const togglePasswordVisibility = () => setShowPassword(prev => !prev);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value: newValue },
    } = e;

    if (type === 'number') {
      onChange(newValue ? Number(newValue) : null);
    } else if (type === 'file') {
      onChange(e.target.files && e.target.files[0]);
    } else {
      onChange(newValue);
    }
  };

  return (
    <FormItem className={wrapperClassName}>
      {!!label && <FormLabel htmlFor={field.id}>{label}</FormLabel>}

      <FormControl>
        <div className="relative">
          {type !== 'file' ? (
            <Input
              {...field}
              type={isPassword && !showPassword ? 'password' : type}
              onChange={handleChange}
              value={value}
              className={cn(isPassword && 'pr-10', className)}
            />
          ) : (
            <Input
              {...field}
              type="file"
              onChange={handleChange}
              className={className}
            />
          )}
          {isPassword && (
            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={togglePasswordVisibility}
              className="absolute right-0 top-1/2 -translate-y-1/2"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </Button>
          )}
        </div>
      </FormControl>

      {!!description && <FormDescription>{description}</FormDescription>}
      <FormMessage />
    </FormItem>
  );
};

export default React.memo(FormInput);
