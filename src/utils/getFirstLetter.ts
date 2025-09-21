const getInitials = (name: string) => {
    if (!name) return '';
    const words = name.split(' ');
    const initials = words.map(word => word[0]).slice(0, 2).join('');
    return initials.toUpperCase();
  };

export default getInitials;
