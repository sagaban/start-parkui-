import { useTranslation } from 'react-i18next';

import { css } from 'styled-system/css';

import { Button } from '~/components/ui/button';

export const DemoWelcome = () => {
  const { t } = useTranslation(['demo']);
  return (
    <div
      className={css({
        display: 'flex',
        flexDirection: 'column',
        gap: '3',
        py: '3',
      })}
    >
      <div
        className={css({ display: 'flex', flexDirection: 'column', gap: '1' })}
      >
        <h2 className={css({ lineHeight: 'none', fontWeight: 'semibold' })}>
          {t('demo:welcome.title')}
        </h2>
        <p
          className={css({ maxW: 'prose', textStyle: 'sm', color: 'fg.muted' })}
        >
          {t('demo:welcome.description')}
        </p>
      </div>
      <div>
        <div className={css({ display: 'flex', flexWrap: 'wrap', gap: '3' })}>
          <Button variant="outline" size="xs" asChild>
            <a href="https://github.com/BearStudio/start-ui-web">GitHub</a>
          </Button>
          <Button variant="outline" size="xs" asChild>
            <a href="https://docs.web.start-ui.com/">
              {t('demo:welcome.documentation')}
            </a>
          </Button>
          <Button variant="outline" size="xs" asChild>
            <a href="https://github.com/BearStudio/start-ui/issues/new">
              {t('demo:welcome.openIssue')}
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};
