import React from 'react';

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

type Props = ControllerRenderProps<FieldValues, string> & {
  description?: string;
  label?: string;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
  disabled?: boolean;
  id?: string;
  wrapperClassName?: string;
  className?: string;
};

const FormInput = (props: Props) => {
  const {
    label,
    description,
    wrapperClassName,
    type = 'text',
    className,
    ...field
  } = props;

  const [showPassword, setShowPassword] = React.useState(false);
  const isPassword = type === 'password';

  const togglePasswordVisibility = () => setShowPassword(prev => !prev);

  return (
    <FormItem className={wrapperClassName}>
      {!!label && <FormLabel htmlFor={field.id}>{label}</FormLabel>}

      <FormControl>
        <div className="relative">
          <Input
            {...field}
            type={isPassword && !showPassword ? 'password' : 'text'}
            className={cn(isPassword && 'pr-10', className)}
          />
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
