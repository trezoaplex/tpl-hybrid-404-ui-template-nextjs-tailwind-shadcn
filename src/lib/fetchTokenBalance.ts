import useUmiStore from "@/store/useUmiStore";
import {
  fetchToken,
  findAssociatedTokenPda,
} from "@trezoaplex-foundation/tpl-toolbox";
import { publicKey } from "@trezoaplex-foundation/umi";

const fetchTokenBalance = async (tokenAddress: string, owner: string) => {
  const umi = useUmiStore.getState().umi;

  const escrowTokenAccountPda = findAssociatedTokenPda(umi, {
    mint: publicKey(tokenAddress),
    owner: publicKey(owner),
  });

  return fetchToken(umi, escrowTokenAccountPda);
};

export default fetchTokenBalance
