import useUmiStore from "@/store/useUmiStore";
import { fetchEscrowV1 } from "@trezoaplex-foundation/tpl-hybrid";
import { publicKey } from "@trezoaplex-foundation/umi";

const fetchEscrow = () => {
  const umi = useUmiStore.getState().umi;

  const escrowAddress = process.env.NEXT_PUBLIC_ESCROW;

  if (!escrowAddress) {
    throw new Error("Escrow address not set in env");
  }

  return fetchEscrowV1(umi, publicKey(escrowAddress));
};

export default fetchEscrow;
