import { Phone } from 'lucide-react';

interface WhatsAppIconProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * Ícone clássico e discreto de telefone para canais de atendimento direto,
 * mantendo postura sóbria sem remeter visualmente ao logotipo do aplicativo.
 */
export function WhatsAppIcon({
  className = 'h-4 w-4',
  strokeWidth = 1.65,
}: WhatsAppIconProps) {
  return (
    <Phone
      className={className}
      strokeWidth={strokeWidth}
      aria-hidden="true"
    />
  );
}
