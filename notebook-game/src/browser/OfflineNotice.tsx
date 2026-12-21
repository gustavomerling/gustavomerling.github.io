import { WifiOff } from 'lucide-react';

// Shown over the browser (and phone apps that need the network) while Wi-Fi is off.
export function OfflineNotice({ where }: { where: string }) {
  return (
    <div className="lb-offline" role="status">
      <WifiOff size={28} />
      <strong>No internet connection</strong>
      <p>{where} needs the network. Turn Wi-Fi back on in quick settings to continue.</p>
    </div>
  );
}
