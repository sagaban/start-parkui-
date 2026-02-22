import { useQuery } from '@tanstack/react-query';
import { Trash2Icon } from 'lucide-react';
import { useFormContext, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { join } from 'remeda';
import { toast } from 'sonner';

import { orpc } from '~/lib/orpc/client';

import {
  FormField,
  FormFieldController,
  FormFieldError,
} from '~/components/form';
import { Button } from '~/components/ui/button';
import { UploadButton } from '~/components/upload/upload-button';

import { css } from 'styled-system/css';

import { envClient } from '~/env/client';
import { BookCover } from '~/features/book/book-cover';
import {
  bookCoverAcceptedFileTypes,
  FormFieldsBook,
} from '~/features/book/schema';
import { openDemoModeDrawer } from '~/features/demo/demo-mode-drawer';

export const FormBookCover = () => {
  const { t } = useTranslation(['book']);
  const form = useFormContext<FormFieldsBook>();
  const genresQuery = useQuery(orpc.genre.getAll.queryOptions());
  const title = useWatch({
    name: 'title',
    control: form.control,
  });
  const genreId = useWatch({
    name: 'genreId',
    control: form.control,
  });
  const author = useWatch({
    name: 'author',
    control: form.control,
  });
  const coverId = useWatch({
    name: 'coverId',
    control: form.control,
  });

  const genre = genresQuery.data?.items.find((item) => item.id === genreId);

  return (
    <FormField>
      <FormFieldController
        control={form.control}
        type="custom"
        name="coverId"
        render={({ field }) => {
          return (
            <>
              <div className={css({ position: 'relative', mb: '2' })}>
                <span className={css({ srOnly: true })}>
                  {t('book:manager.uploadCover')}
                </span>
                <BookCover
                  className={css({ opacity: '0.6' })}
                  book={{
                    title,
                    author,
                    genre,
                    coverId,
                  }}
                />

                <div
                  className={css({
                    position: 'absolute',
                    top: '1/2',
                    left: '1/2',
                    display: 'flex',
                    translate: 'auto',
                    translateX: '-1/2',
                    translateY: '-1/2',
                    gap: '2',
                  })}
                >
                  <UploadButton
                    uploadRoute="bookCover"
                    inputProps={{
                      accept: join(bookCoverAcceptedFileTypes, ','),
                    }}
                    className={css({ bg: 'rgba(0,0,0,0.5)', color: 'white' })}
                    variant="plain"
                    onSuccess={(file) => field.onChange(file.objectInfo.key)}
                    onError={() => {
                      if (envClient.VITE_IS_DEMO) {
                        openDemoModeDrawer();
                        return;
                      }
                      toast.error(t('book:manager.uploadErrors.failed'));
                    }}
                  />
                  {field.value && (
                    <Button
                      variant="plain"
                      className={css({ bg: 'rgba(0,0,0,0.5)', color: 'white' })}
                      size="sm"
                      onClick={() => field.onChange(undefined)}
                    >
                      <Trash2Icon />
                    </Button>
                  )}
                </div>
              </div>
              <FormFieldError />
            </>
          );
        }}
      />
    </FormField>
  );
};
