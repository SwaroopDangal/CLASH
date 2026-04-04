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
  clashItems: Array<clashItems>;
  clashComment: Array<clashComment>;
};

type clashItemForm = {
  image: File | null;
};

type clashItems = {
  id: Number;
  image: string;
  count: Number;
};

type clashComment = {
  id: Number;
  comment: string;
  createdAt: string;
};
