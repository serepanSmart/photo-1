export const cx = (...classes: (string | false | null | undefined)[]): string =>
  classes.filter((c): c is string => !!c).join(' ');

export const scrollToSection = (id: string): void => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export const getInitials = (name: string): string =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('');
