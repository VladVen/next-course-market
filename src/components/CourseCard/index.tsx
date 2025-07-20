'use client';
import { memo, useCallback } from 'react';

import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { useAuth } from '@/hooks';
import { formatPrice } from '@/lib/formatPrice';
import useCreateCheckout from '@/queries/stripe/useCreateCheckout';
import type { CoursesType } from '@/types';

type Props = {
  course: CoursesType;
  isLibrary?: boolean;
};

const CourseCard = (props: Props) => {
  const {
    course: { name, description, previewImg, _id, price },
    isLibrary,
  } = props;

  const { isAdmin, isUser, isLoggedIn } = useAuth();

  const { t } = useTranslation('courses');

  const { mutateAsync } = useCreateCheckout();

  const router = useRouter();

  const onClickCard = useCallback(() => {
    if (isAdmin) {
      router.push(`/courses/${_id}/edit`);
    } else {
      router.push(`/market/${_id}`);
    }
  }, [_id, isAdmin, router]);

  const onBuy = useCallback(async () => {
    if (!isLoggedIn) {
      await mutateAsync(_id);
    } else {
      router.push(`/login`);
    }
  }, [_id, isLoggedIn, mutateAsync, router]);

  return (
    <Card className="border-primary cursor-pointer">
      <CardHeader>
        <CardTitle className="text-center">{name}</CardTitle>
      </CardHeader>

      <span className="font-bold text-5xl overflow-hidden text-ellipsis my-2 text-center">
        {formatPrice(price)}
      </span>

      <CardDescription className="text-center px-6 break-words">
        {description}
      </CardDescription>

      <CardContent onClick={e => e.stopPropagation()} className="px-6">
        <img src={previewImg} alt={name} />

        <div className="mt-2 flex gap-2 justify-center">
          <Button onClick={onClickCard} className="flex-1">
            {t('check')}
          </Button>

          {isUser && !isLibrary && (
            <Button className="flex-1" onClick={onBuy}>
              {t('buy')}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default memo(CourseCard);
