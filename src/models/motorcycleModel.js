import { supabase } from "../config/supabaseClient.js";

export const MotorcycleModel = {
  async getAll() {
    const { data, error } = await supabase
      .from("motorcycles")
      .select("*, brands(name)"); 
    if (error) throw error;
    return data;
  },
  async create(payload) {
    const { data, error } = await supabase.from("motorcycles").insert([payload]).select().single();
    if (error) throw error;
    return data;
  }
};