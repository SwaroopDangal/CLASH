type ClashFormType = {
  title?: string;
  description?: string;
};

type ClashFormErrorType = {
  title?: string;
  description?: string;
  image?: string;
  expire_at?: string;
};

type clashType = {
  id: Number;
  user_id: Number;
  title: string;
  description: string;
  image: string;
  created_at: string;
  expire_at: string;
};

type clashItemForm = {
  image: File | null;
}