import { useTheme } from 'next-themes';
import { Toaster, ToasterProps } from 'sonner';

export const Sonner = ({ ...props }: ToasterProps) => {
  const { theme } = useTheme();
  return (
    <Toaster
      theme={theme === 'dark' ? 'dark' : 'light'}
      position="top-center"
      offset={{
        top: 'calc(16px + env(safe-area-inset-top))',
        bottom: 'calc(16px + env(safe-area-inset-bottom))',
        left: 'calc(16px + env(safe-area-inset-left))',
        right: 'calc(16px + env(safe-area-inset-right))',
      }}
      mobileOffset={{
        top: 'calc(8px + env(safe-area-inset-top))',
        bottom: 'calc(8px + env(safe-area-inset-bottom))',
        left: 'calc(8px + env(safe-area-inset-left))',
        right: 'calc(8px + env(safe-area-inset-right))',
      }}
      {...props}
    />
  );
};
