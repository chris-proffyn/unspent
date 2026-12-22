import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAppDataAccess } from "@unspent/data";
import { readMobileEnv } from "./readMobileEnv";

export function createMobileDataAccess() {
  return createAppDataAccess(readMobileEnv(), {
    storage: AsyncStorage,
    detectSessionInUrl: false,
  });
}
