import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
  Upload: { input: any; output: any; }
};

export type AnswerReviewInput = {
  comment: Scalars['String']['input'];
  review_id: Scalars['Int']['input'];
};

export type ApplyPromocodeInput = {
  code: Scalars['String']['input'];
};

export type ChangeRequestStatusInput = {
  request_id: Scalars['Int']['input'];
  status: Scalars['String']['input'];
};

export type CreatePaymentInput = {
  code?: InputMaybe<Scalars['String']['input']>;
  propertyId: Scalars['Int']['input'];
};

export type CreateViewInput = {
  property_id?: InputMaybe<Scalars['Int']['input']>;
  subdomain?: InputMaybe<Scalars['String']['input']>;
};

export type CurrentUser = {
  avatar: Image;
  email: Scalars['String']['output'];
  favorites: Array<Scalars['Int']['output']>;
  first_name: Scalars['String']['output'];
  last_name: Scalars['String']['output'];
  phone: Scalars['String']['output'];
};

export type EditAccordion = {
  description: Scalars['String']['output'];
  heading: Scalars['String']['output'];
};

export type EditAccordionInput = {
  description: Scalars['String']['input'];
  heading: Scalars['String']['input'];
};

export type EditBed = {
  bed: Scalars['String']['output'];
  count: Scalars['String']['output'];
};

export type EditBedInput = {
  bed: Scalars['String']['input'];
  count: Scalars['String']['input'];
};

export type EditLocation = {
  city: Scalars['String']['output'];
  country: Scalars['String']['output'];
  full_address: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  lat: Scalars['String']['output'];
  lng: Scalars['String']['output'];
};

export type EditLocationInput = {
  city: Scalars['String']['input'];
  country: Scalars['String']['input'];
  full_address: Scalars['String']['input'];
  id?: InputMaybe<Scalars['Int']['input']>;
  lat: Scalars['String']['input'];
  lng: Scalars['String']['input'];
};

export type EditProfileInput = {
  first_name: Scalars['String']['input'];
  last_name: Scalars['String']['input'];
  max?: InputMaybe<Scalars['String']['input']>;
  new_avatar?: InputMaybe<Scalars['Upload']['input']>;
  old_avatar?: InputMaybe<Scalars['String']['input']>;
  telegram?: InputMaybe<Scalars['String']['input']>;
  website?: InputMaybe<Scalars['String']['input']>;
  whatsapp?: InputMaybe<Scalars['String']['input']>;
};

export type EditProperty = {
  accept_animals: Scalars['String']['output'];
  accept_children: Scalars['String']['output'];
  accept_smoking: Scalars['String']['output'];
  accordions: Array<EditAccordion>;
  arrival: Scalars['DateTime']['output'];
  cancellation_policy?: Maybe<Scalars['String']['output']>;
  category: Scalars['String']['output'];
  departure: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  direction: Scalars['String']['output'];
  features: Array<Scalars['String']['output']>;
  id: Scalars['Int']['output'];
  location: EditLocation;
  name: Scalars['String']['output'];
  old_banner: File;
  old_files: Array<File>;
  old_poster: File;
  prepayment?: Maybe<Scalars['String']['output']>;
  rooms: Array<EditRoom>;
  seo: EditSeo;
};

export type EditPropertyInput = {
  accept_animals: Scalars['String']['input'];
  accept_children: Scalars['String']['input'];
  accept_smoking: Scalars['String']['input'];
  accordions: Array<EditAccordionInput>;
  arrival: Scalars['DateTime']['input'];
  cancellation_policy: Scalars['String']['input'];
  category: Scalars['String']['input'];
  departure: Scalars['DateTime']['input'];
  description: Scalars['String']['input'];
  direction: Scalars['String']['input'];
  features: Array<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['Int']['input']>;
  location: EditLocationInput;
  name: Scalars['String']['input'];
  new_banner?: InputMaybe<Scalars['Upload']['input']>;
  new_files?: InputMaybe<Array<Scalars['Upload']['input']>>;
  new_poster?: InputMaybe<Scalars['Upload']['input']>;
  old_banner?: InputMaybe<FileInput>;
  old_files?: InputMaybe<Array<FileInput>>;
  old_poster?: InputMaybe<FileInput>;
  prepayment: Scalars['String']['input'];
  rooms: Array<EditRoomInput>;
  seo: EditSeoInput;
};

export type EditRoom = {
  area: Scalars['String']['output'];
  beds: Array<EditBed>;
  extra_beds_count: Scalars['String']['output'];
  features: Array<Scalars['String']['output']>;
  guests_count: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  old_files: Array<File>;
  rooms_count: Scalars['String']['output'];
};

export type EditRoomInput = {
  area: Scalars['String']['input'];
  beds: Array<EditBedInput>;
  extra_beds_count: Scalars['String']['input'];
  features: Array<Scalars['String']['input']>;
  guests_count: Scalars['String']['input'];
  id?: InputMaybe<Scalars['Int']['input']>;
  name: Scalars['String']['input'];
  new_files?: InputMaybe<Array<Scalars['Upload']['input']>>;
  old_files?: InputMaybe<Array<FileInput>>;
  rooms_count: Scalars['String']['input'];
};

export type EditSeo = {
  description: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  title: Scalars['String']['output'];
};

export type EditSeoInput = {
  description: Scalars['String']['input'];
  id?: InputMaybe<Scalars['Int']['input']>;
  title: Scalars['String']['input'];
};

export type EditUser = {
  avatar: Image;
  first_name: Scalars['String']['output'];
  last_name: Scalars['String']['output'];
  max?: Maybe<Scalars['String']['output']>;
  telegram?: Maybe<Scalars['String']['output']>;
  website?: Maybe<Scalars['String']['output']>;
  whatsapp?: Maybe<Scalars['String']['output']>;
};

export type File = {
  filename_disk: Scalars['String']['output'];
  id: Scalars['String']['output'];
};

export type FileInput = {
  filename_disk: Scalars['String']['input'];
  id: Scalars['String']['input'];
};

export type Image = {
  description?: Maybe<Scalars['String']['output']>;
  filename_disk: Scalars['String']['output'];
};

export type JwtLoginInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  is_remember?: InputMaybe<Scalars['Boolean']['input']>;
  password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
};

export type JwtRegisterInput = {
  confirm_password: Scalars['String']['input'];
  email: Scalars['String']['input'];
  email_code: Scalars['String']['input'];
  first_name: Scalars['String']['input'];
  is_remember?: InputMaybe<Scalars['Boolean']['input']>;
  last_name: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  phone_code: Scalars['String']['input'];
};

export type JwtResetInput = {
  confirm_new_password: Scalars['String']['input'];
  email?: InputMaybe<Scalars['String']['input']>;
  new_password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
};

export type LeaveComplaintInput = {
  comment: Scalars['String']['input'];
};

export type LeaveRequestInput = {
  comment?: InputMaybe<Scalars['String']['input']>;
  entry_date: Scalars['String']['input'];
  exit_date: Scalars['String']['input'];
  guests_count: Scalars['String']['input'];
  room_id: Scalars['Int']['input'];
};

export type LeaveReviewInput = {
  comment: Scalars['String']['input'];
  property_id: Scalars['Int']['input'];
  rating: Scalars['Int']['input'];
};

export type LeaveWebsiteRequestInput = {
  comment?: InputMaybe<Scalars['String']['input']>;
  entry_date: Scalars['String']['input'];
  exit_date: Scalars['String']['input'];
  guests_count: Scalars['String']['input'];
  name: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  room_id?: InputMaybe<Scalars['Int']['input']>;
  website_subdomain: Scalars['String']['input'];
};

export type MailerConfirmInput = {
  code: Scalars['String']['input'];
  email: Scalars['String']['input'];
};

export type MailerVerifyInput = {
  email: Scalars['String']['input'];
  is_exist?: InputMaybe<Scalars['Boolean']['input']>;
  is_unique?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Mutation = {
  answerReview: Scalars['String']['output'];
  applyPromocode: Promocode;
  changeRequestStatus: Scalars['Int']['output'];
  createPayment: Scalars['String']['output'];
  createSubdomain: Scalars['String']['output'];
  createView: Scalars['Boolean']['output'];
  deleteProperty: Scalars['Boolean']['output'];
  deleteSubdomain: Scalars['String']['output'];
  editProfile: EditUser;
  editProperty: EditProperty;
  jwtLogin: CurrentUser;
  jwtRegister: CurrentUser;
  jwtReset: Scalars['Boolean']['output'];
  leaveComplaint: Scalars['Boolean']['output'];
  leaveRequest: Scalars['Boolean']['output'];
  leaveReview: Scalars['Boolean']['output'];
  leaveWebsiteRequest: Scalars['Boolean']['output'];
  logout: Scalars['Boolean']['output'];
  mailerConfirm: Scalars['Boolean']['output'];
  mailerVerify: Scalars['Boolean']['output'];
  submitOrder: Scalars['Int']['output'];
  toggleFavoriteProperty: Scalars['Int']['output'];
  twilioConfirm: TwilioStatus;
  twilioVerify: TwilioStatus;
  updatePrices: Array<Price>;
};


export type MutationAnswerReviewArgs = {
  input: AnswerReviewInput;
};


export type MutationApplyPromocodeArgs = {
  input: ApplyPromocodeInput;
};


export type MutationChangeRequestStatusArgs = {
  input: ChangeRequestStatusInput;
};


export type MutationCreatePaymentArgs = {
  input: CreatePaymentInput;
};


export type MutationCreateViewArgs = {
  data: CreateViewInput;
};


export type MutationDeletePropertyArgs = {
  propertyId: Scalars['Int']['input'];
};


export type MutationDeleteSubdomainArgs = {
  id: Scalars['String']['input'];
};


export type MutationEditProfileArgs = {
  input: EditProfileInput;
};


export type MutationEditPropertyArgs = {
  input: EditPropertyInput;
};


export type MutationJwtLoginArgs = {
  input: JwtLoginInput;
};


export type MutationJwtRegisterArgs = {
  input: JwtRegisterInput;
};


export type MutationJwtResetArgs = {
  input: JwtResetInput;
};


export type MutationLeaveComplaintArgs = {
  input: LeaveComplaintInput;
};


export type MutationLeaveRequestArgs = {
  input: LeaveRequestInput;
};


export type MutationLeaveReviewArgs = {
  input: LeaveReviewInput;
};


export type MutationLeaveWebsiteRequestArgs = {
  input: LeaveWebsiteRequestInput;
};


export type MutationMailerConfirmArgs = {
  input: MailerConfirmInput;
};


export type MutationMailerVerifyArgs = {
  input: MailerVerifyInput;
};


export type MutationSubmitOrderArgs = {
  propertyId: Scalars['Int']['input'];
};


export type MutationToggleFavoritePropertyArgs = {
  propertyId: Scalars['Int']['input'];
};


export type MutationTwilioConfirmArgs = {
  input: TwilioConfirmInput;
};


export type MutationTwilioVerifyArgs = {
  input: TwilioVerifyInput;
};


export type MutationUpdatePricesArgs = {
  input: Array<UpdatePriceInput>;
};

export type Price = {
  month: Scalars['Int']['output'];
  price: Scalars['Int']['output'];
  room: Scalars['Int']['output'];
  year: Scalars['Int']['output'];
};

export type Promocode = {
  isFixed: Scalars['Boolean']['output'];
  value: Scalars['Int']['output'];
};

export type PropertyForEdit = {
  beds: Array<SelectItem>;
  categories: Array<SelectItem>;
  directions: Array<SelectItem>;
  property?: Maybe<EditProperty>;
  property_features: Array<SelectItem>;
  room_features: Array<SelectItem>;
};

export type Query = {
  currentUser: CurrentUser;
  editUser: EditUser;
  getDomains: Scalars['String']['output'];
  propertyForEdit: PropertyForEdit;
};


export type QueryPropertyForEditArgs = {
  propertyId?: InputMaybe<Scalars['Float']['input']>;
};

export type SelectItem = {
  label: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export type TwilioConfirmInput = {
  code: Scalars['String']['input'];
  phone: Scalars['String']['input'];
};

export enum TwilioStatus {
  Approved = 'APPROVED',
  Pending = 'PENDING'
}

export type TwilioVerifyInput = {
  is_exist?: InputMaybe<Scalars['Boolean']['input']>;
  is_unique?: InputMaybe<Scalars['Boolean']['input']>;
  phone: Scalars['String']['input'];
};

export type UpdatePriceInput = {
  month: Scalars['Int']['input'];
  price: Scalars['Int']['input'];
  room: Scalars['Int']['input'];
  year: Scalars['Int']['input'];
};

export type CreateViewMutationVariables = Exact<{
  data: CreateViewInput;
}>;


export type CreateViewMutation = { createView: boolean };

export type LeaveRequestMutationVariables = Exact<{
  input: LeaveWebsiteRequestInput;
}>;


export type LeaveRequestMutation = { leaveWebsiteRequest: boolean };


export const CreateViewDocument = gql`
    mutation CreateView($data: CreateViewInput!) {
  createView(data: $data)
}
    `;
export type CreateViewMutationFn = Apollo.MutationFunction<CreateViewMutation, CreateViewMutationVariables>;

/**
 * __useCreateViewMutation__
 *
 * To run a mutation, you first call `useCreateViewMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateViewMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createViewMutation, { data, loading, error }] = useCreateViewMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useCreateViewMutation(baseOptions?: Apollo.MutationHookOptions<CreateViewMutation, CreateViewMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateViewMutation, CreateViewMutationVariables>(CreateViewDocument, options);
      }
export type CreateViewMutationHookResult = ReturnType<typeof useCreateViewMutation>;
export type CreateViewMutationResult = Apollo.MutationResult<CreateViewMutation>;
export type CreateViewMutationOptions = Apollo.BaseMutationOptions<CreateViewMutation, CreateViewMutationVariables>;
export const LeaveRequestDocument = gql`
    mutation LeaveRequest($input: LeaveWebsiteRequestInput!) {
  leaveWebsiteRequest(input: $input)
}
    `;
export type LeaveRequestMutationFn = Apollo.MutationFunction<LeaveRequestMutation, LeaveRequestMutationVariables>;

/**
 * __useLeaveRequestMutation__
 *
 * To run a mutation, you first call `useLeaveRequestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLeaveRequestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [leaveRequestMutation, { data, loading, error }] = useLeaveRequestMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useLeaveRequestMutation(baseOptions?: Apollo.MutationHookOptions<LeaveRequestMutation, LeaveRequestMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LeaveRequestMutation, LeaveRequestMutationVariables>(LeaveRequestDocument, options);
      }
export type LeaveRequestMutationHookResult = ReturnType<typeof useLeaveRequestMutation>;
export type LeaveRequestMutationResult = Apollo.MutationResult<LeaveRequestMutation>;
export type LeaveRequestMutationOptions = Apollo.BaseMutationOptions<LeaveRequestMutation, LeaveRequestMutationVariables>;