'use client';

import { memo, use, useCallback, useEffect, useState } from 'react';

import { notFound, useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import PageContainer from '@/components/ui/page-container';
import { Spinner } from '@/components/ui/spinner';

import { useAuth } from '@/hooks';
import { parseErrors } from '@/lib/parseErrors';
import useGetCourse from '@/queries/courses/useGetCourse';
import useCreateCheckout from '@/queries/stripe/useCreateCheckout';

const MarketItem = ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = use(params);

  const { t } = useTranslation('courses');

  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: course, isLoading, error } = useGetCourse(slug);

  const { isUser, isLoggedIn } = useAuth();

  const { mutateAsync } = useCreateCheckout();

  const router = useRouter();

  useEffect(() => {
    const parsedError = parseErrors(error);
    if (
      parsedError === 'error.course.not.found' ||
      parsedError === 'error.server.failure' ||
      !slug
    ) {
      notFound();
    }
  }, [error, slug]);

  const onBuy = useCallback(async () => {
    if (!isLoggedIn) {
      await mutateAsync(course?._id as string);
    } else {
      router.push(`/login`);
    }
  }, [course?._id, isLoggedIn, mutateAsync, router]);

  if (isLoading) {
    return <Spinner size="large" />;
  }

  return (
    <PageContainer
      header={{
        title: course?.name || t('view.title'),
        actions: isUser && !course?.materials && (
          <Button className="flex-1" onClick={onBuy}>
            {t('buy')}
          </Button>
        ),
      }}
      isLoading={isLoading}
    >
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogTrigger asChild>
          <img
            src={course?.previewImg}
            alt="previewImg"
            className="w-[100%] cursor-pointer hover:opacity-90 transition-opacity rounded-md"
          />
        </DialogTrigger>
        <DialogContent className="max-w-[90vw] max-h-[90vh] p-0">
          <img
            src={course?.previewImg}
            alt="previewImg"
            className="w-full h-full object-contain"
          />
        </DialogContent>
      </Dialog>

      <div className="px-4 py-2 bg-muted rounded-md">
        <div className="text-sm text-muted-foreground">
          {t('view.description')}
        </div>
        <div className="break-words">{course?.description}</div>
      </div>
      {course?.materials && (
        <div className="px-4 py-2 bg-muted rounded-md">
          <div className="text-sm text-muted-foreground">
            {t('view.materials')}
          </div>
          <div className="break-words">{course?.materials}</div>
        </div>
      )}
    </PageContainer>
  );
};

export default memo(MarketItem);
