import { useState, useCallback } from 'react';
import { WalletState } from '@/types/wallet';

export const useWallet = () => {
  const [walletState, setWalletState] = useState<WalletState>({
    address: null,
    isConnected: false,
    isConnecting: false,
    error: null,
    chainId: null,
    balance: null,
  });

  // TODO: Implement MetaMask detection
  const isMetamaskInstalled: boolean = typeof window !== 'undefined' && typeof window.ethereum !== 'undefined';

  // TODO: Implement wallet connection
  const connect = useCallback(async () => {
    // Implementation needed:
    // 1. Check if MetaMask is installed
    // Check if MetaMask is installed

    // Function to connect to MetaMask wallet
    if (!isMetamaskInstalled) {
      // We are checking to see if metamask is not present
      console.error("MetaMask is not installed");
      return;
    }
    else {
      // if metamask is present, we can try to connect
      try {
        // Request account access if needed via Default eth functions
        // 2. Request account access using eth_requestAccounts

        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        console.log("Wallet connected:", accounts[0]);
        // Update state with connected account
        setWalletState((prevState) => ({
          ...prevState,
          address: accounts[0],
          isConnected: true,
          isConnecting: false,
          error: null,
        }));
        return accounts[0];
      } catch (error) {
        console.error("Error connecting to wallet:", error);
      }
    }

    // 3. Get account address and chain ID
    // Get ETH balance
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });

    const address = accounts[0];
    console.log("Address:", address);
    if (!address) {
      console.error("No address found");
      return;
    }
    else {
    const balance = await window.ethereum.request({
      method: 'eth_getBalance',
      params: [address, 'latest'],
    });
    console.log("Balance:", balance);
  }
    // 4. Get account balance using eth_getBalance 
    // 5. Update wallet state
    setWalletState((prevState) => ({
      ...prevState,
      balance: balance,
    }));

    // 6. Handle errors appropriately
  }, []);

  // TODO: Implement wallet disconnection
  const disconnect = useCallback(() => {
    // Implementation needed:
    // Reset wallet state to initial values

    console.log('Disconnect wallet - TO BE IMPLEMENTED');
  }, []);

  return {
    ...walletState,
    isMetamaskInstalled,
    connect,
    disconnect,
  };
};
