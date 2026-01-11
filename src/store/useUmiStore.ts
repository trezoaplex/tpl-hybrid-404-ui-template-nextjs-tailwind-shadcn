import { dasApi } from "@trezoaplex-foundation/digital-asset-standard-api";
import { tplTokenMetadata } from "@trezoaplex-foundation/tpl-token-metadata";
import {
  Signer,
  Umi,
  createNoopSigner,
  publicKey,
  signerIdentity,
} from "@trezoaplex-foundation/umi";
import { createUmi } from "@trezoaplex-foundation/umi-bundle-defaults";
import { createSignerFromWalletAdapter } from "@trezoaplex-foundation/umi-signer-wallet-adapters";
import { WalletAdapter } from "@trezoa/wallet-adapter-base";
import { create } from "zustand";

interface UmiState {
  umi: Umi;
  signer: Signer | undefined;
  updateSigner: (signer: WalletAdapter) => void;
}

const useUmiStore = create<UmiState>()((set) => ({
  umi: createUmi(process.env.NEXT_PUBLIC_RPC!)
    .use(
      signerIdentity(
        createNoopSigner(publicKey("11111111111111111111111111111111"))
      )
    )
    .use(dasApi())
    .use(tplTokenMetadata()),
  signer: undefined,
  updateSigner: (signer) => {
    set(() => ({ signer: createSignerFromWalletAdapter(signer) }));
  },
}));

export default useUmiStore;
