import { DasApiAsset } from "@trezoaplex-foundation/digital-asset-standard-api";
import { Token } from "@trezoaplex-foundation/tpl-toolbox";
import { create } from "zustand";

interface TokenState {
  tokenAccount: Token | undefined | null;
  updateTokenAccount: (tokenAccount: Token | null) => void;
  tokenAsset: DasApiAsset | undefined | null;
  updateTokenAsset: (tokenAsset: DasApiAsset) => void;
}

const useTokenStore = create<TokenState>()((set) => ({
  tokenAccount: undefined,
  updateTokenAccount: (tokenAccount: Token | null) => set({ tokenAccount }),
  tokenAsset: undefined,
  updateTokenAsset: (tokenAsset: DasApiAsset) => set({ tokenAsset }),
}));

export default useTokenStore;
