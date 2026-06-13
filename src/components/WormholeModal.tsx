import WormholeConfirmModal from './WormholeConfirmModal';
import WormholeResultModal from './WormholeResultModal';

export { WormholeConfirmModal, WormholeResultModal };

export default function WormholeModal() {
  return (
    <>
      <WormholeConfirmModal />
      <WormholeResultModal />
    </>
  );
}
