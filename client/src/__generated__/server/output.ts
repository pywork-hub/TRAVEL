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

export type FileFragment = { id: string, filename_disk: string };

export type EditPropertyFragment = { id: number, name: string, description: string, arrival: any, departure: any, accept_children: string, accept_animals: string, accept_smoking: string, prepayment?: string | null, cancellation_policy?: string | null, category: string, direction: string, features: Array<string>, location: { id: number, lat: string, lng: string, country: string, city: string, full_address: string }, old_poster: { id: string, filename_disk: string }, old_banner: { id: string, filename_disk: string }, old_files: Array<{ id: string, filename_disk: string }>, rooms: Array<{ id: number, name: string, guests_count: string, rooms_count: string, extra_beds_count: string, area: string, features: Array<string>, old_files: Array<{ id: string, filename_disk: string }>, beds: Array<{ count: string, bed: string }> }>, accordions: Array<{ heading: string, description: string }>, seo: { title: string, description: string } };

export type SelectItemFragment = { label: string, value: string };

export type JwtLoginMutationVariables = Exact<{
  input: JwtLoginInput;
}>;


export type JwtLoginMutation = { jwtLogin: { first_name: string, last_name: string, email: string, phone: string, favorites: Array<number>, avatar: { filename_disk: string, description?: string | null } } };

export type JwtRegisterMutationVariables = Exact<{
  input: JwtRegisterInput;
}>;


export type JwtRegisterMutation = { jwtRegister: { first_name: string, last_name: string, email: string, phone: string, favorites: Array<number>, avatar: { filename_disk: string, description?: string | null } } };

export type JwtResetMutationVariables = Exact<{
  input: JwtResetInput;
}>;


export type JwtResetMutation = { jwtReset: boolean };

export type AuthConfirmMutationVariables = Exact<{
  mailer: MailerConfirmInput;
  twilio: TwilioConfirmInput;
}>;


export type AuthConfirmMutation = { mailerConfirm: boolean, twilioConfirm: TwilioStatus };

export type AuthVerifyMutationVariables = Exact<{
  mailer: MailerVerifyInput;
  twilio: TwilioVerifyInput;
}>;


export type AuthVerifyMutation = { mailerVerify: boolean, twilioVerify: TwilioStatus };

export type MailerConfirmMutationVariables = Exact<{
  input: MailerConfirmInput;
}>;


export type MailerConfirmMutation = { mailerConfirm: boolean };

export type MailerVerifyMutationVariables = Exact<{
  input: MailerVerifyInput;
}>;


export type MailerVerifyMutation = { mailerVerify: boolean };

export type TwilioConfirmMutationVariables = Exact<{
  input: TwilioConfirmInput;
}>;


export type TwilioConfirmMutation = { twilioConfirm: TwilioStatus };

export type TwilioVerifyMutationVariables = Exact<{
  input: TwilioVerifyInput;
}>;


export type TwilioVerifyMutation = { twilioVerify: TwilioStatus };

export type CreateViewMutationVariables = Exact<{
  data: CreateViewInput;
}>;


export type CreateViewMutation = { createView: boolean };

export type LogoutMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutMutation = { logout: boolean };

export type CreatePaymentMutationVariables = Exact<{
  input: CreatePaymentInput;
}>;


export type CreatePaymentMutation = { createPayment: string };

export type ApplyPromocodeMutationVariables = Exact<{
  input: ApplyPromocodeInput;
}>;


export type ApplyPromocodeMutation = { applyPromocode: { isFixed: boolean, value: number } };

export type DeletePropertyMutationVariables = Exact<{
  propertyId: Scalars['Int']['input'];
}>;


export type DeletePropertyMutation = { deleteProperty: boolean };

export type EditPropertyMutationVariables = Exact<{
  input: EditPropertyInput;
}>;


export type EditPropertyMutation = { editProperty: { id: number, name: string, description: string, arrival: any, departure: any, accept_children: string, accept_animals: string, accept_smoking: string, prepayment?: string | null, cancellation_policy?: string | null, category: string, direction: string, features: Array<string>, location: { id: number, lat: string, lng: string, country: string, city: string, full_address: string }, old_poster: { id: string, filename_disk: string }, old_banner: { id: string, filename_disk: string }, old_files: Array<{ id: string, filename_disk: string }>, rooms: Array<{ id: number, name: string, guests_count: string, rooms_count: string, extra_beds_count: string, area: string, features: Array<string>, old_files: Array<{ id: string, filename_disk: string }>, beds: Array<{ count: string, bed: string }> }>, accordions: Array<{ heading: string, description: string }>, seo: { title: string, description: string } } };

export type ToggleFavoritePropertyMutationVariables = Exact<{
  propertyId: Scalars['Int']['input'];
}>;


export type ToggleFavoritePropertyMutation = { toggleFavoriteProperty: number };

export type UpdatePricesMutationVariables = Exact<{
  input: Array<UpdatePriceInput> | UpdatePriceInput;
}>;


export type UpdatePricesMutation = { updatePrices: Array<{ room: number, year: number, month: number, price: number }> };

export type ChangeRequestStatusMutationVariables = Exact<{
  input: ChangeRequestStatusInput;
}>;


export type ChangeRequestStatusMutation = { changeRequestStatus: number };

export type LeaveRequestMutationVariables = Exact<{
  input: LeaveRequestInput;
}>;


export type LeaveRequestMutation = { leaveRequest: boolean };

export type AnswerReviewMutationVariables = Exact<{
  input: AnswerReviewInput;
}>;


export type AnswerReviewMutation = { answerReview: string };

export type LeaveReviewMutationVariables = Exact<{
  input: LeaveReviewInput;
}>;


export type LeaveReviewMutation = { leaveReview: boolean };

export type EditProfileMutationVariables = Exact<{
  input: EditProfileInput;
}>;


export type EditProfileMutation = { editProfile: { first_name: string, last_name: string, whatsapp?: string | null, max?: string | null, telegram?: string | null, website?: string | null, avatar: { filename_disk: string } } };

export type LeaveComplaintMutationVariables = Exact<{
  input: LeaveComplaintInput;
}>;


export type LeaveComplaintMutation = { leaveComplaint: boolean };

export type PropertyForEditQueryVariables = Exact<{
  propertyId?: InputMaybe<Scalars['Float']['input']>;
}>;


export type PropertyForEditQuery = { propertyForEdit: { property?: { id: number, name: string, description: string, arrival: any, departure: any, accept_children: string, accept_animals: string, accept_smoking: string, prepayment?: string | null, cancellation_policy?: string | null, category: string, direction: string, features: Array<string>, location: { id: number, lat: string, lng: string, country: string, city: string, full_address: string }, old_poster: { id: string, filename_disk: string }, old_banner: { id: string, filename_disk: string }, old_files: Array<{ id: string, filename_disk: string }>, rooms: Array<{ id: number, name: string, guests_count: string, rooms_count: string, extra_beds_count: string, area: string, features: Array<string>, old_files: Array<{ id: string, filename_disk: string }>, beds: Array<{ count: string, bed: string }> }>, accordions: Array<{ heading: string, description: string }>, seo: { title: string, description: string } } | null, categories: Array<{ label: string, value: string }>, directions: Array<{ label: string, value: string }>, property_features: Array<{ label: string, value: string }>, room_features: Array<{ label: string, value: string }>, beds: Array<{ label: string, value: string }> } };

export type CurrentUserQueryVariables = Exact<{ [key: string]: never; }>;


export type CurrentUserQuery = { currentUser: { first_name: string, last_name: string, email: string, phone: string, favorites: Array<number>, avatar: { filename_disk: string, description?: string | null } } };

export type EditUserQueryVariables = Exact<{ [key: string]: never; }>;


export type EditUserQuery = { editUser: { first_name: string, last_name: string, whatsapp?: string | null, max?: string | null, telegram?: string | null, website?: string | null, avatar: { filename_disk: string } } };

export const FileFragmentDoc = gql`
    fragment File on File {
  id
  filename_disk
}
    `;
export const EditPropertyFragmentDoc = gql`
    fragment EditProperty on EditProperty {
  id
  name
  description
  arrival
  departure
  accept_children
  accept_animals
  accept_smoking
  prepayment
  cancellation_policy
  location {
    id
    lat
    lng
    country
    city
    full_address
  }
  old_poster {
    ...File
  }
  old_banner {
    ...File
  }
  old_files {
    ...File
  }
  category
  direction
  rooms {
    id
    name
    old_files {
      ...File
    }
    guests_count
    rooms_count
    extra_beds_count
    area
    beds {
      count
      bed
    }
    features
  }
  features
  accordions {
    heading
    description
  }
  seo {
    title
    description
  }
}
    ${FileFragmentDoc}`;
export const SelectItemFragmentDoc = gql`
    fragment SelectItem on SelectItem {
  label
  value
}
    `;
export const JwtLoginDocument = gql`
    mutation JwtLogin($input: JwtLoginInput!) {
  jwtLogin(input: $input) {
    first_name
    last_name
    email
    phone
    favorites
    avatar {
      filename_disk
      description
    }
  }
}
    `;
export type JwtLoginMutationFn = Apollo.MutationFunction<JwtLoginMutation, JwtLoginMutationVariables>;

/**
 * __useJwtLoginMutation__
 *
 * To run a mutation, you first call `useJwtLoginMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useJwtLoginMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [jwtLoginMutation, { data, loading, error }] = useJwtLoginMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useJwtLoginMutation(baseOptions?: Apollo.MutationHookOptions<JwtLoginMutation, JwtLoginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<JwtLoginMutation, JwtLoginMutationVariables>(JwtLoginDocument, options);
      }
export type JwtLoginMutationHookResult = ReturnType<typeof useJwtLoginMutation>;
export type JwtLoginMutationResult = Apollo.MutationResult<JwtLoginMutation>;
export type JwtLoginMutationOptions = Apollo.BaseMutationOptions<JwtLoginMutation, JwtLoginMutationVariables>;
export const JwtRegisterDocument = gql`
    mutation JwtRegister($input: JwtRegisterInput!) {
  jwtRegister(input: $input) {
    first_name
    last_name
    email
    phone
    favorites
    avatar {
      filename_disk
      description
    }
  }
}
    `;
export type JwtRegisterMutationFn = Apollo.MutationFunction<JwtRegisterMutation, JwtRegisterMutationVariables>;

/**
 * __useJwtRegisterMutation__
 *
 * To run a mutation, you first call `useJwtRegisterMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useJwtRegisterMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [jwtRegisterMutation, { data, loading, error }] = useJwtRegisterMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useJwtRegisterMutation(baseOptions?: Apollo.MutationHookOptions<JwtRegisterMutation, JwtRegisterMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<JwtRegisterMutation, JwtRegisterMutationVariables>(JwtRegisterDocument, options);
      }
export type JwtRegisterMutationHookResult = ReturnType<typeof useJwtRegisterMutation>;
export type JwtRegisterMutationResult = Apollo.MutationResult<JwtRegisterMutation>;
export type JwtRegisterMutationOptions = Apollo.BaseMutationOptions<JwtRegisterMutation, JwtRegisterMutationVariables>;
export const JwtResetDocument = gql`
    mutation JwtReset($input: JwtResetInput!) {
  jwtReset(input: $input)
}
    `;
export type JwtResetMutationFn = Apollo.MutationFunction<JwtResetMutation, JwtResetMutationVariables>;

/**
 * __useJwtResetMutation__
 *
 * To run a mutation, you first call `useJwtResetMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useJwtResetMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [jwtResetMutation, { data, loading, error }] = useJwtResetMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useJwtResetMutation(baseOptions?: Apollo.MutationHookOptions<JwtResetMutation, JwtResetMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<JwtResetMutation, JwtResetMutationVariables>(JwtResetDocument, options);
      }
export type JwtResetMutationHookResult = ReturnType<typeof useJwtResetMutation>;
export type JwtResetMutationResult = Apollo.MutationResult<JwtResetMutation>;
export type JwtResetMutationOptions = Apollo.BaseMutationOptions<JwtResetMutation, JwtResetMutationVariables>;
export const AuthConfirmDocument = gql`
    mutation AuthConfirm($mailer: MailerConfirmInput!, $twilio: TwilioConfirmInput!) {
  mailerConfirm(input: $mailer)
  twilioConfirm(input: $twilio)
}
    `;
export type AuthConfirmMutationFn = Apollo.MutationFunction<AuthConfirmMutation, AuthConfirmMutationVariables>;

/**
 * __useAuthConfirmMutation__
 *
 * To run a mutation, you first call `useAuthConfirmMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAuthConfirmMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [authConfirmMutation, { data, loading, error }] = useAuthConfirmMutation({
 *   variables: {
 *      mailer: // value for 'mailer'
 *      twilio: // value for 'twilio'
 *   },
 * });
 */
export function useAuthConfirmMutation(baseOptions?: Apollo.MutationHookOptions<AuthConfirmMutation, AuthConfirmMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AuthConfirmMutation, AuthConfirmMutationVariables>(AuthConfirmDocument, options);
      }
export type AuthConfirmMutationHookResult = ReturnType<typeof useAuthConfirmMutation>;
export type AuthConfirmMutationResult = Apollo.MutationResult<AuthConfirmMutation>;
export type AuthConfirmMutationOptions = Apollo.BaseMutationOptions<AuthConfirmMutation, AuthConfirmMutationVariables>;
export const AuthVerifyDocument = gql`
    mutation AuthVerify($mailer: MailerVerifyInput!, $twilio: TwilioVerifyInput!) {
  mailerVerify(input: $mailer)
  twilioVerify(input: $twilio)
}
    `;
export type AuthVerifyMutationFn = Apollo.MutationFunction<AuthVerifyMutation, AuthVerifyMutationVariables>;

/**
 * __useAuthVerifyMutation__
 *
 * To run a mutation, you first call `useAuthVerifyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAuthVerifyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [authVerifyMutation, { data, loading, error }] = useAuthVerifyMutation({
 *   variables: {
 *      mailer: // value for 'mailer'
 *      twilio: // value for 'twilio'
 *   },
 * });
 */
export function useAuthVerifyMutation(baseOptions?: Apollo.MutationHookOptions<AuthVerifyMutation, AuthVerifyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AuthVerifyMutation, AuthVerifyMutationVariables>(AuthVerifyDocument, options);
      }
export type AuthVerifyMutationHookResult = ReturnType<typeof useAuthVerifyMutation>;
export type AuthVerifyMutationResult = Apollo.MutationResult<AuthVerifyMutation>;
export type AuthVerifyMutationOptions = Apollo.BaseMutationOptions<AuthVerifyMutation, AuthVerifyMutationVariables>;
export const MailerConfirmDocument = gql`
    mutation MailerConfirm($input: MailerConfirmInput!) {
  mailerConfirm(input: $input)
}
    `;
export type MailerConfirmMutationFn = Apollo.MutationFunction<MailerConfirmMutation, MailerConfirmMutationVariables>;

/**
 * __useMailerConfirmMutation__
 *
 * To run a mutation, you first call `useMailerConfirmMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useMailerConfirmMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [mailerConfirmMutation, { data, loading, error }] = useMailerConfirmMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useMailerConfirmMutation(baseOptions?: Apollo.MutationHookOptions<MailerConfirmMutation, MailerConfirmMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<MailerConfirmMutation, MailerConfirmMutationVariables>(MailerConfirmDocument, options);
      }
export type MailerConfirmMutationHookResult = ReturnType<typeof useMailerConfirmMutation>;
export type MailerConfirmMutationResult = Apollo.MutationResult<MailerConfirmMutation>;
export type MailerConfirmMutationOptions = Apollo.BaseMutationOptions<MailerConfirmMutation, MailerConfirmMutationVariables>;
export const MailerVerifyDocument = gql`
    mutation MailerVerify($input: MailerVerifyInput!) {
  mailerVerify(input: $input)
}
    `;
export type MailerVerifyMutationFn = Apollo.MutationFunction<MailerVerifyMutation, MailerVerifyMutationVariables>;

/**
 * __useMailerVerifyMutation__
 *
 * To run a mutation, you first call `useMailerVerifyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useMailerVerifyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [mailerVerifyMutation, { data, loading, error }] = useMailerVerifyMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useMailerVerifyMutation(baseOptions?: Apollo.MutationHookOptions<MailerVerifyMutation, MailerVerifyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<MailerVerifyMutation, MailerVerifyMutationVariables>(MailerVerifyDocument, options);
      }
export type MailerVerifyMutationHookResult = ReturnType<typeof useMailerVerifyMutation>;
export type MailerVerifyMutationResult = Apollo.MutationResult<MailerVerifyMutation>;
export type MailerVerifyMutationOptions = Apollo.BaseMutationOptions<MailerVerifyMutation, MailerVerifyMutationVariables>;
export const TwilioConfirmDocument = gql`
    mutation TwilioConfirm($input: TwilioConfirmInput!) {
  twilioConfirm(input: $input)
}
    `;
export type TwilioConfirmMutationFn = Apollo.MutationFunction<TwilioConfirmMutation, TwilioConfirmMutationVariables>;

/**
 * __useTwilioConfirmMutation__
 *
 * To run a mutation, you first call `useTwilioConfirmMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useTwilioConfirmMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [twilioConfirmMutation, { data, loading, error }] = useTwilioConfirmMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useTwilioConfirmMutation(baseOptions?: Apollo.MutationHookOptions<TwilioConfirmMutation, TwilioConfirmMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<TwilioConfirmMutation, TwilioConfirmMutationVariables>(TwilioConfirmDocument, options);
      }
export type TwilioConfirmMutationHookResult = ReturnType<typeof useTwilioConfirmMutation>;
export type TwilioConfirmMutationResult = Apollo.MutationResult<TwilioConfirmMutation>;
export type TwilioConfirmMutationOptions = Apollo.BaseMutationOptions<TwilioConfirmMutation, TwilioConfirmMutationVariables>;
export const TwilioVerifyDocument = gql`
    mutation TwilioVerify($input: TwilioVerifyInput!) {
  twilioVerify(input: $input)
}
    `;
export type TwilioVerifyMutationFn = Apollo.MutationFunction<TwilioVerifyMutation, TwilioVerifyMutationVariables>;

/**
 * __useTwilioVerifyMutation__
 *
 * To run a mutation, you first call `useTwilioVerifyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useTwilioVerifyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [twilioVerifyMutation, { data, loading, error }] = useTwilioVerifyMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useTwilioVerifyMutation(baseOptions?: Apollo.MutationHookOptions<TwilioVerifyMutation, TwilioVerifyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<TwilioVerifyMutation, TwilioVerifyMutationVariables>(TwilioVerifyDocument, options);
      }
export type TwilioVerifyMutationHookResult = ReturnType<typeof useTwilioVerifyMutation>;
export type TwilioVerifyMutationResult = Apollo.MutationResult<TwilioVerifyMutation>;
export type TwilioVerifyMutationOptions = Apollo.BaseMutationOptions<TwilioVerifyMutation, TwilioVerifyMutationVariables>;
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
export const LogoutDocument = gql`
    mutation Logout {
  logout
}
    `;
export type LogoutMutationFn = Apollo.MutationFunction<LogoutMutation, LogoutMutationVariables>;

/**
 * __useLogoutMutation__
 *
 * To run a mutation, you first call `useLogoutMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLogoutMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [logoutMutation, { data, loading, error }] = useLogoutMutation({
 *   variables: {
 *   },
 * });
 */
export function useLogoutMutation(baseOptions?: Apollo.MutationHookOptions<LogoutMutation, LogoutMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LogoutMutation, LogoutMutationVariables>(LogoutDocument, options);
      }
export type LogoutMutationHookResult = ReturnType<typeof useLogoutMutation>;
export type LogoutMutationResult = Apollo.MutationResult<LogoutMutation>;
export type LogoutMutationOptions = Apollo.BaseMutationOptions<LogoutMutation, LogoutMutationVariables>;
export const CreatePaymentDocument = gql`
    mutation CreatePayment($input: CreatePaymentInput!) {
  createPayment(input: $input)
}
    `;
export type CreatePaymentMutationFn = Apollo.MutationFunction<CreatePaymentMutation, CreatePaymentMutationVariables>;

/**
 * __useCreatePaymentMutation__
 *
 * To run a mutation, you first call `useCreatePaymentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreatePaymentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createPaymentMutation, { data, loading, error }] = useCreatePaymentMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreatePaymentMutation(baseOptions?: Apollo.MutationHookOptions<CreatePaymentMutation, CreatePaymentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreatePaymentMutation, CreatePaymentMutationVariables>(CreatePaymentDocument, options);
      }
export type CreatePaymentMutationHookResult = ReturnType<typeof useCreatePaymentMutation>;
export type CreatePaymentMutationResult = Apollo.MutationResult<CreatePaymentMutation>;
export type CreatePaymentMutationOptions = Apollo.BaseMutationOptions<CreatePaymentMutation, CreatePaymentMutationVariables>;
export const ApplyPromocodeDocument = gql`
    mutation ApplyPromocode($input: ApplyPromocodeInput!) {
  applyPromocode(input: $input) {
    isFixed
    value
  }
}
    `;
export type ApplyPromocodeMutationFn = Apollo.MutationFunction<ApplyPromocodeMutation, ApplyPromocodeMutationVariables>;

/**
 * __useApplyPromocodeMutation__
 *
 * To run a mutation, you first call `useApplyPromocodeMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useApplyPromocodeMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [applyPromocodeMutation, { data, loading, error }] = useApplyPromocodeMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useApplyPromocodeMutation(baseOptions?: Apollo.MutationHookOptions<ApplyPromocodeMutation, ApplyPromocodeMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ApplyPromocodeMutation, ApplyPromocodeMutationVariables>(ApplyPromocodeDocument, options);
      }
export type ApplyPromocodeMutationHookResult = ReturnType<typeof useApplyPromocodeMutation>;
export type ApplyPromocodeMutationResult = Apollo.MutationResult<ApplyPromocodeMutation>;
export type ApplyPromocodeMutationOptions = Apollo.BaseMutationOptions<ApplyPromocodeMutation, ApplyPromocodeMutationVariables>;
export const DeletePropertyDocument = gql`
    mutation DeleteProperty($propertyId: Int!) {
  deleteProperty(propertyId: $propertyId)
}
    `;
export type DeletePropertyMutationFn = Apollo.MutationFunction<DeletePropertyMutation, DeletePropertyMutationVariables>;

/**
 * __useDeletePropertyMutation__
 *
 * To run a mutation, you first call `useDeletePropertyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeletePropertyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deletePropertyMutation, { data, loading, error }] = useDeletePropertyMutation({
 *   variables: {
 *      propertyId: // value for 'propertyId'
 *   },
 * });
 */
export function useDeletePropertyMutation(baseOptions?: Apollo.MutationHookOptions<DeletePropertyMutation, DeletePropertyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeletePropertyMutation, DeletePropertyMutationVariables>(DeletePropertyDocument, options);
      }
export type DeletePropertyMutationHookResult = ReturnType<typeof useDeletePropertyMutation>;
export type DeletePropertyMutationResult = Apollo.MutationResult<DeletePropertyMutation>;
export type DeletePropertyMutationOptions = Apollo.BaseMutationOptions<DeletePropertyMutation, DeletePropertyMutationVariables>;
export const EditPropertyDocument = gql`
    mutation EditProperty($input: EditPropertyInput!) {
  editProperty(input: $input) {
    ...EditProperty
  }
}
    ${EditPropertyFragmentDoc}`;
export type EditPropertyMutationFn = Apollo.MutationFunction<EditPropertyMutation, EditPropertyMutationVariables>;

/**
 * __useEditPropertyMutation__
 *
 * To run a mutation, you first call `useEditPropertyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useEditPropertyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [editPropertyMutation, { data, loading, error }] = useEditPropertyMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useEditPropertyMutation(baseOptions?: Apollo.MutationHookOptions<EditPropertyMutation, EditPropertyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<EditPropertyMutation, EditPropertyMutationVariables>(EditPropertyDocument, options);
      }
export type EditPropertyMutationHookResult = ReturnType<typeof useEditPropertyMutation>;
export type EditPropertyMutationResult = Apollo.MutationResult<EditPropertyMutation>;
export type EditPropertyMutationOptions = Apollo.BaseMutationOptions<EditPropertyMutation, EditPropertyMutationVariables>;
export const ToggleFavoritePropertyDocument = gql`
    mutation ToggleFavoriteProperty($propertyId: Int!) {
  toggleFavoriteProperty(propertyId: $propertyId)
}
    `;
export type ToggleFavoritePropertyMutationFn = Apollo.MutationFunction<ToggleFavoritePropertyMutation, ToggleFavoritePropertyMutationVariables>;

/**
 * __useToggleFavoritePropertyMutation__
 *
 * To run a mutation, you first call `useToggleFavoritePropertyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useToggleFavoritePropertyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [toggleFavoritePropertyMutation, { data, loading, error }] = useToggleFavoritePropertyMutation({
 *   variables: {
 *      propertyId: // value for 'propertyId'
 *   },
 * });
 */
export function useToggleFavoritePropertyMutation(baseOptions?: Apollo.MutationHookOptions<ToggleFavoritePropertyMutation, ToggleFavoritePropertyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ToggleFavoritePropertyMutation, ToggleFavoritePropertyMutationVariables>(ToggleFavoritePropertyDocument, options);
      }
export type ToggleFavoritePropertyMutationHookResult = ReturnType<typeof useToggleFavoritePropertyMutation>;
export type ToggleFavoritePropertyMutationResult = Apollo.MutationResult<ToggleFavoritePropertyMutation>;
export type ToggleFavoritePropertyMutationOptions = Apollo.BaseMutationOptions<ToggleFavoritePropertyMutation, ToggleFavoritePropertyMutationVariables>;
export const UpdatePricesDocument = gql`
    mutation UpdatePrices($input: [UpdatePriceInput!]!) {
  updatePrices(input: $input) {
    room
    year
    month
    price
  }
}
    `;
export type UpdatePricesMutationFn = Apollo.MutationFunction<UpdatePricesMutation, UpdatePricesMutationVariables>;

/**
 * __useUpdatePricesMutation__
 *
 * To run a mutation, you first call `useUpdatePricesMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatePricesMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatePricesMutation, { data, loading, error }] = useUpdatePricesMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdatePricesMutation(baseOptions?: Apollo.MutationHookOptions<UpdatePricesMutation, UpdatePricesMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdatePricesMutation, UpdatePricesMutationVariables>(UpdatePricesDocument, options);
      }
export type UpdatePricesMutationHookResult = ReturnType<typeof useUpdatePricesMutation>;
export type UpdatePricesMutationResult = Apollo.MutationResult<UpdatePricesMutation>;
export type UpdatePricesMutationOptions = Apollo.BaseMutationOptions<UpdatePricesMutation, UpdatePricesMutationVariables>;
export const ChangeRequestStatusDocument = gql`
    mutation ChangeRequestStatus($input: ChangeRequestStatusInput!) {
  changeRequestStatus(input: $input)
}
    `;
export type ChangeRequestStatusMutationFn = Apollo.MutationFunction<ChangeRequestStatusMutation, ChangeRequestStatusMutationVariables>;

/**
 * __useChangeRequestStatusMutation__
 *
 * To run a mutation, you first call `useChangeRequestStatusMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useChangeRequestStatusMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [changeRequestStatusMutation, { data, loading, error }] = useChangeRequestStatusMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useChangeRequestStatusMutation(baseOptions?: Apollo.MutationHookOptions<ChangeRequestStatusMutation, ChangeRequestStatusMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ChangeRequestStatusMutation, ChangeRequestStatusMutationVariables>(ChangeRequestStatusDocument, options);
      }
export type ChangeRequestStatusMutationHookResult = ReturnType<typeof useChangeRequestStatusMutation>;
export type ChangeRequestStatusMutationResult = Apollo.MutationResult<ChangeRequestStatusMutation>;
export type ChangeRequestStatusMutationOptions = Apollo.BaseMutationOptions<ChangeRequestStatusMutation, ChangeRequestStatusMutationVariables>;
export const LeaveRequestDocument = gql`
    mutation LeaveRequest($input: LeaveRequestInput!) {
  leaveRequest(input: $input)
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
export const AnswerReviewDocument = gql`
    mutation AnswerReview($input: AnswerReviewInput!) {
  answerReview(input: $input)
}
    `;
export type AnswerReviewMutationFn = Apollo.MutationFunction<AnswerReviewMutation, AnswerReviewMutationVariables>;

/**
 * __useAnswerReviewMutation__
 *
 * To run a mutation, you first call `useAnswerReviewMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAnswerReviewMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [answerReviewMutation, { data, loading, error }] = useAnswerReviewMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useAnswerReviewMutation(baseOptions?: Apollo.MutationHookOptions<AnswerReviewMutation, AnswerReviewMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AnswerReviewMutation, AnswerReviewMutationVariables>(AnswerReviewDocument, options);
      }
export type AnswerReviewMutationHookResult = ReturnType<typeof useAnswerReviewMutation>;
export type AnswerReviewMutationResult = Apollo.MutationResult<AnswerReviewMutation>;
export type AnswerReviewMutationOptions = Apollo.BaseMutationOptions<AnswerReviewMutation, AnswerReviewMutationVariables>;
export const LeaveReviewDocument = gql`
    mutation LeaveReview($input: LeaveReviewInput!) {
  leaveReview(input: $input)
}
    `;
export type LeaveReviewMutationFn = Apollo.MutationFunction<LeaveReviewMutation, LeaveReviewMutationVariables>;

/**
 * __useLeaveReviewMutation__
 *
 * To run a mutation, you first call `useLeaveReviewMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLeaveReviewMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [leaveReviewMutation, { data, loading, error }] = useLeaveReviewMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useLeaveReviewMutation(baseOptions?: Apollo.MutationHookOptions<LeaveReviewMutation, LeaveReviewMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LeaveReviewMutation, LeaveReviewMutationVariables>(LeaveReviewDocument, options);
      }
export type LeaveReviewMutationHookResult = ReturnType<typeof useLeaveReviewMutation>;
export type LeaveReviewMutationResult = Apollo.MutationResult<LeaveReviewMutation>;
export type LeaveReviewMutationOptions = Apollo.BaseMutationOptions<LeaveReviewMutation, LeaveReviewMutationVariables>;
export const EditProfileDocument = gql`
    mutation EditProfile($input: EditProfileInput!) {
  editProfile(input: $input) {
    first_name
    last_name
    whatsapp
    max
    telegram
    website
    avatar {
      filename_disk
    }
  }
}
    `;
export type EditProfileMutationFn = Apollo.MutationFunction<EditProfileMutation, EditProfileMutationVariables>;

/**
 * __useEditProfileMutation__
 *
 * To run a mutation, you first call `useEditProfileMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useEditProfileMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [editProfileMutation, { data, loading, error }] = useEditProfileMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useEditProfileMutation(baseOptions?: Apollo.MutationHookOptions<EditProfileMutation, EditProfileMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<EditProfileMutation, EditProfileMutationVariables>(EditProfileDocument, options);
      }
export type EditProfileMutationHookResult = ReturnType<typeof useEditProfileMutation>;
export type EditProfileMutationResult = Apollo.MutationResult<EditProfileMutation>;
export type EditProfileMutationOptions = Apollo.BaseMutationOptions<EditProfileMutation, EditProfileMutationVariables>;
export const LeaveComplaintDocument = gql`
    mutation LeaveComplaint($input: LeaveComplaintInput!) {
  leaveComplaint(input: $input)
}
    `;
export type LeaveComplaintMutationFn = Apollo.MutationFunction<LeaveComplaintMutation, LeaveComplaintMutationVariables>;

/**
 * __useLeaveComplaintMutation__
 *
 * To run a mutation, you first call `useLeaveComplaintMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLeaveComplaintMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [leaveComplaintMutation, { data, loading, error }] = useLeaveComplaintMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useLeaveComplaintMutation(baseOptions?: Apollo.MutationHookOptions<LeaveComplaintMutation, LeaveComplaintMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LeaveComplaintMutation, LeaveComplaintMutationVariables>(LeaveComplaintDocument, options);
      }
export type LeaveComplaintMutationHookResult = ReturnType<typeof useLeaveComplaintMutation>;
export type LeaveComplaintMutationResult = Apollo.MutationResult<LeaveComplaintMutation>;
export type LeaveComplaintMutationOptions = Apollo.BaseMutationOptions<LeaveComplaintMutation, LeaveComplaintMutationVariables>;
export const PropertyForEditDocument = gql`
    query PropertyForEdit($propertyId: Float) {
  propertyForEdit(propertyId: $propertyId) {
    property {
      ...EditProperty
    }
    categories {
      ...SelectItem
    }
    directions {
      ...SelectItem
    }
    property_features {
      ...SelectItem
    }
    room_features {
      ...SelectItem
    }
    beds {
      ...SelectItem
    }
  }
}
    ${EditPropertyFragmentDoc}
${SelectItemFragmentDoc}`;

/**
 * __usePropertyForEditQuery__
 *
 * To run a query within a React component, call `usePropertyForEditQuery` and pass it any options that fit your needs.
 * When your component renders, `usePropertyForEditQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePropertyForEditQuery({
 *   variables: {
 *      propertyId: // value for 'propertyId'
 *   },
 * });
 */
export function usePropertyForEditQuery(baseOptions?: Apollo.QueryHookOptions<PropertyForEditQuery, PropertyForEditQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<PropertyForEditQuery, PropertyForEditQueryVariables>(PropertyForEditDocument, options);
      }
export function usePropertyForEditLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<PropertyForEditQuery, PropertyForEditQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<PropertyForEditQuery, PropertyForEditQueryVariables>(PropertyForEditDocument, options);
        }
export function usePropertyForEditSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<PropertyForEditQuery, PropertyForEditQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<PropertyForEditQuery, PropertyForEditQueryVariables>(PropertyForEditDocument, options);
        }
export type PropertyForEditQueryHookResult = ReturnType<typeof usePropertyForEditQuery>;
export type PropertyForEditLazyQueryHookResult = ReturnType<typeof usePropertyForEditLazyQuery>;
export type PropertyForEditSuspenseQueryHookResult = ReturnType<typeof usePropertyForEditSuspenseQuery>;
export type PropertyForEditQueryResult = Apollo.QueryResult<PropertyForEditQuery, PropertyForEditQueryVariables>;
export const CurrentUserDocument = gql`
    query CurrentUser {
  currentUser {
    first_name
    last_name
    email
    phone
    favorites
    avatar {
      filename_disk
      description
    }
  }
}
    `;

/**
 * __useCurrentUserQuery__
 *
 * To run a query within a React component, call `useCurrentUserQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentUserQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentUserQuery({
 *   variables: {
 *   },
 * });
 */
export function useCurrentUserQuery(baseOptions?: Apollo.QueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CurrentUserQuery, CurrentUserQueryVariables>(CurrentUserDocument, options);
      }
export function useCurrentUserLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CurrentUserQuery, CurrentUserQueryVariables>(CurrentUserDocument, options);
        }
export function useCurrentUserSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CurrentUserQuery, CurrentUserQueryVariables>(CurrentUserDocument, options);
        }
export type CurrentUserQueryHookResult = ReturnType<typeof useCurrentUserQuery>;
export type CurrentUserLazyQueryHookResult = ReturnType<typeof useCurrentUserLazyQuery>;
export type CurrentUserSuspenseQueryHookResult = ReturnType<typeof useCurrentUserSuspenseQuery>;
export type CurrentUserQueryResult = Apollo.QueryResult<CurrentUserQuery, CurrentUserQueryVariables>;
export const EditUserDocument = gql`
    query EditUser {
  editUser {
    first_name
    last_name
    whatsapp
    max
    telegram
    website
    avatar {
      filename_disk
    }
  }
}
    `;

/**
 * __useEditUserQuery__
 *
 * To run a query within a React component, call `useEditUserQuery` and pass it any options that fit your needs.
 * When your component renders, `useEditUserQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useEditUserQuery({
 *   variables: {
 *   },
 * });
 */
export function useEditUserQuery(baseOptions?: Apollo.QueryHookOptions<EditUserQuery, EditUserQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<EditUserQuery, EditUserQueryVariables>(EditUserDocument, options);
      }
export function useEditUserLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<EditUserQuery, EditUserQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<EditUserQuery, EditUserQueryVariables>(EditUserDocument, options);
        }
export function useEditUserSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<EditUserQuery, EditUserQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<EditUserQuery, EditUserQueryVariables>(EditUserDocument, options);
        }
export type EditUserQueryHookResult = ReturnType<typeof useEditUserQuery>;
export type EditUserLazyQueryHookResult = ReturnType<typeof useEditUserLazyQuery>;
export type EditUserSuspenseQueryHookResult = ReturnType<typeof useEditUserSuspenseQuery>;
export type EditUserQueryResult = Apollo.QueryResult<EditUserQuery, EditUserQueryVariables>;