interface TelegramUser {
  first_name?: string;
  last_name?: string;
  username?: string;
}

interface TelegramWebApp {
  initDataUnsafe?: {
    user?: TelegramUser;
  };
  ready?: () => void;
  expand?: () => void;
  setHeaderColor?: (color: string) => void;
  setBottomBarColor?: (color: string) => void;
}

export function initTelegramWebApp(): void {
  if (typeof window === 'undefined') return;
  const tg = (window as WindowWithTelegram).Telegram?.WebApp;
  tg?.ready?.();
  tg?.expand?.();
  tg?.setHeaderColor?.('#061321');
  tg?.setBottomBarColor?.('#061321');
}

type WindowWithTelegram = Window & {
  Telegram?: {
    WebApp?: TelegramWebApp;
  };
};

export function getTelegramDefaultName(): string {
  if (typeof window === 'undefined') {
    return 'Путешественник';
  }

  const telegram = (window as WindowWithTelegram).Telegram?.WebApp;
  const user = telegram?.initDataUnsafe?.user;

  if (!user) {
    return 'Путешественник';
  }

  const fullName = [user.first_name, user.last_name]
    .filter((part): part is string => Boolean(part && part.trim()))
    .join(' ')
    .trim();

  return fullName || user.username || 'Путешественник';
}
