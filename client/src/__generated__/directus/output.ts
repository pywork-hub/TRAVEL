import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T;
export type InputMaybe<T> = T;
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
  Date: { input: any; output: any; }
  GraphQLStringOrFloat: { input: any; output: any; }
  JSON: { input: any; output: any; }
};

export enum EventEnum {
  Create = 'create',
  Delete = 'delete',
  Update = 'update'
}

export type Mutation = {
  create_views_item: Maybe<Views>;
  create_views_items: Array<Views>;
};


export type MutationCreate_Views_ItemArgs = {
  data: Create_Views_Input;
};


export type MutationCreate_Views_ItemsArgs = {
  data: InputMaybe<Array<Create_Views_Input>>;
  filter: InputMaybe<Views_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Query = {
  accordions: Array<Accordions>;
  accordions_aggregated: Array<Accordions_Aggregated>;
  accordions_by_id: Maybe<Accordions>;
  accordions_by_version: Maybe<Version_Accordions>;
  beds: Array<Beds>;
  beds_aggregated: Array<Beds_Aggregated>;
  beds_by_id: Maybe<Beds>;
  beds_by_version: Maybe<Version_Beds>;
  blog_page: Maybe<Blog_Page>;
  blog_page_by_version: Maybe<Version_Blog_Page>;
  categories: Array<Categories>;
  categories_aggregated: Array<Categories_Aggregated>;
  categories_by_id: Maybe<Categories>;
  categories_by_version: Maybe<Version_Categories>;
  directions: Array<Directions>;
  directions_aggregated: Array<Directions_Aggregated>;
  directions_by_id: Maybe<Directions>;
  directions_by_version: Maybe<Version_Directions>;
  favorites: Array<Favorites>;
  favorites_aggregated: Array<Favorites_Aggregated>;
  favorites_by_id: Maybe<Favorites>;
  favorites_by_version: Maybe<Version_Favorites>;
  home_page: Maybe<Home_Page>;
  home_page_by_version: Maybe<Version_Home_Page>;
  locations: Array<Locations>;
  locations_aggregated: Array<Locations_Aggregated>;
  locations_by_id: Maybe<Locations>;
  locations_by_version: Maybe<Version_Locations>;
  post_image: Array<Post_Image>;
  post_image_aggregated: Array<Post_Image_Aggregated>;
  post_image_by_id: Maybe<Post_Image>;
  post_image_by_version: Maybe<Version_Post_Image>;
  posts: Array<Posts>;
  posts_aggregated: Array<Posts_Aggregated>;
  posts_by_id: Maybe<Posts>;
  posts_by_version: Maybe<Version_Posts>;
  posts_content_nodes: Array<Posts_Content_Nodes>;
  posts_content_nodes_aggregated: Array<Posts_Content_Nodes_Aggregated>;
  posts_content_nodes_by_id: Maybe<Posts_Content_Nodes>;
  posts_content_nodes_by_version: Maybe<Version_Posts_Content_Nodes>;
  posts_directions: Array<Posts_Directions>;
  posts_directions_aggregated: Array<Posts_Directions_Aggregated>;
  posts_directions_by_id: Maybe<Posts_Directions>;
  posts_directions_by_version: Maybe<Version_Posts_Directions>;
  prices: Array<Prices>;
  prices_aggregated: Array<Prices_Aggregated>;
  prices_by_id: Maybe<Prices>;
  prices_by_version: Maybe<Version_Prices>;
  properties: Array<Properties>;
  properties_aggregated: Array<Properties_Aggregated>;
  properties_by_id: Maybe<Properties>;
  properties_by_version: Maybe<Version_Properties>;
  properties_files: Array<Properties_Files>;
  properties_files_aggregated: Array<Properties_Files_Aggregated>;
  properties_files_by_id: Maybe<Properties_Files>;
  properties_files_by_version: Maybe<Version_Properties_Files>;
  properties_property_features_item: Array<Properties_Property_Features_Item>;
  properties_property_features_item_aggregated: Array<Properties_Property_Features_Item_Aggregated>;
  properties_property_features_item_by_id: Maybe<Properties_Property_Features_Item>;
  properties_property_features_item_by_version: Maybe<Version_Properties_Property_Features_Item>;
  properties_users: Array<Properties_Users>;
  properties_users_aggregated: Array<Properties_Users_Aggregated>;
  properties_users_by_id: Maybe<Properties_Users>;
  properties_users_by_version: Maybe<Version_Properties_Users>;
  property_features: Array<Property_Features>;
  property_features_aggregated: Array<Property_Features_Aggregated>;
  property_features_by_id: Maybe<Property_Features>;
  property_features_by_version: Maybe<Version_Property_Features>;
  property_features_item: Array<Property_Features_Item>;
  property_features_item_aggregated: Array<Property_Features_Item_Aggregated>;
  property_features_item_by_id: Maybe<Property_Features_Item>;
  property_features_item_by_version: Maybe<Version_Property_Features_Item>;
  requests: Array<Requests>;
  requests_aggregated: Array<Requests_Aggregated>;
  requests_by_id: Maybe<Requests>;
  requests_by_version: Maybe<Version_Requests>;
  reviews: Array<Reviews>;
  reviews_aggregated: Array<Reviews_Aggregated>;
  reviews_by_id: Maybe<Reviews>;
  reviews_by_version: Maybe<Version_Reviews>;
  room_features: Array<Room_Features>;
  room_features_aggregated: Array<Room_Features_Aggregated>;
  room_features_by_id: Maybe<Room_Features>;
  room_features_by_version: Maybe<Version_Room_Features>;
  room_features_item: Array<Room_Features_Item>;
  room_features_item_aggregated: Array<Room_Features_Item_Aggregated>;
  room_features_item_by_id: Maybe<Room_Features_Item>;
  room_features_item_by_version: Maybe<Version_Room_Features_Item>;
  rooms: Array<Rooms>;
  rooms_aggregated: Array<Rooms_Aggregated>;
  rooms_beds: Array<Rooms_Beds>;
  rooms_beds_aggregated: Array<Rooms_Beds_Aggregated>;
  rooms_beds_by_id: Maybe<Rooms_Beds>;
  rooms_beds_by_version: Maybe<Version_Rooms_Beds>;
  rooms_by_id: Maybe<Rooms>;
  rooms_by_version: Maybe<Version_Rooms>;
  rooms_files: Array<Rooms_Files>;
  rooms_files_aggregated: Array<Rooms_Files_Aggregated>;
  rooms_files_by_id: Maybe<Rooms_Files>;
  rooms_files_by_version: Maybe<Version_Rooms_Files>;
  rooms_room_features_item: Array<Rooms_Room_Features_Item>;
  rooms_room_features_item_aggregated: Array<Rooms_Room_Features_Item_Aggregated>;
  rooms_room_features_item_by_id: Maybe<Rooms_Room_Features_Item>;
  rooms_room_features_item_by_version: Maybe<Version_Rooms_Room_Features_Item>;
  rubrics: Array<Rubrics>;
  rubrics_aggregated: Array<Rubrics_Aggregated>;
  rubrics_by_id: Maybe<Rubrics>;
  rubrics_by_version: Maybe<Version_Rubrics>;
  seo: Array<Seo>;
  seo_aggregated: Array<Seo_Aggregated>;
  seo_blocks: Array<Seo_Blocks>;
  seo_blocks_aggregated: Array<Seo_Blocks_Aggregated>;
  seo_blocks_by_id: Maybe<Seo_Blocks>;
  seo_blocks_by_version: Maybe<Version_Seo_Blocks>;
  seo_by_id: Maybe<Seo>;
  seo_by_version: Maybe<Version_Seo>;
  sliders: Array<Sliders>;
  sliders_aggregated: Array<Sliders_Aggregated>;
  sliders_by_id: Maybe<Sliders>;
  sliders_by_version: Maybe<Version_Sliders>;
  sliders_categories: Array<Sliders_Categories>;
  sliders_categories_aggregated: Array<Sliders_Categories_Aggregated>;
  sliders_categories_by_id: Maybe<Sliders_Categories>;
  sliders_categories_by_version: Maybe<Version_Sliders_Categories>;
  sliders_directions: Array<Sliders_Directions>;
  sliders_directions_aggregated: Array<Sliders_Directions_Aggregated>;
  sliders_directions_by_id: Maybe<Sliders_Directions>;
  sliders_directions_by_version: Maybe<Version_Sliders_Directions>;
  sliders_posts: Array<Sliders_Posts>;
  sliders_posts_aggregated: Array<Sliders_Posts_Aggregated>;
  sliders_posts_by_id: Maybe<Sliders_Posts>;
  sliders_posts_by_version: Maybe<Version_Sliders_Posts>;
  sliders_properties: Array<Sliders_Properties>;
  sliders_properties_aggregated: Array<Sliders_Properties_Aggregated>;
  sliders_properties_by_id: Maybe<Sliders_Properties>;
  sliders_properties_by_version: Maybe<Version_Sliders_Properties>;
  users: Array<Users>;
  users_aggregated: Array<Users_Aggregated>;
  users_by_id: Maybe<Users>;
  users_by_version: Maybe<Version_Users>;
  users_properties: Array<Users_Properties>;
  users_properties_aggregated: Array<Users_Properties_Aggregated>;
  users_properties_by_id: Maybe<Users_Properties>;
  users_properties_by_version: Maybe<Version_Users_Properties>;
  views: Array<Views>;
  views_aggregated: Array<Views_Aggregated>;
  views_by_id: Maybe<Views>;
  views_by_version: Maybe<Version_Views>;
  websites: Array<Websites>;
  websites_aggregated: Array<Websites_Aggregated>;
  websites_by_id: Maybe<Websites>;
  websites_by_version: Maybe<Version_Websites>;
};


export type QueryAccordionsArgs = {
  filter: InputMaybe<Accordions_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryAccordions_AggregatedArgs = {
  filter: InputMaybe<Accordions_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryAccordions_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryAccordions_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryBedsArgs = {
  filter: InputMaybe<Beds_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryBeds_AggregatedArgs = {
  filter: InputMaybe<Beds_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryBeds_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryBeds_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryBlog_PageArgs = {
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryBlog_Page_By_VersionArgs = {
  version: Scalars['String']['input'];
};


export type QueryCategoriesArgs = {
  filter: InputMaybe<Categories_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryCategories_AggregatedArgs = {
  filter: InputMaybe<Categories_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryCategories_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryCategories_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryDirectionsArgs = {
  filter: InputMaybe<Directions_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryDirections_AggregatedArgs = {
  filter: InputMaybe<Directions_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryDirections_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryDirections_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryFavoritesArgs = {
  filter: InputMaybe<Favorites_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryFavorites_AggregatedArgs = {
  filter: InputMaybe<Favorites_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryFavorites_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryFavorites_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryHome_PageArgs = {
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryHome_Page_By_VersionArgs = {
  version: Scalars['String']['input'];
};


export type QueryLocationsArgs = {
  filter: InputMaybe<Locations_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryLocations_AggregatedArgs = {
  filter: InputMaybe<Locations_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryLocations_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryLocations_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryPost_ImageArgs = {
  filter: InputMaybe<Post_Image_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPost_Image_AggregatedArgs = {
  filter: InputMaybe<Post_Image_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPost_Image_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryPost_Image_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryPostsArgs = {
  filter: InputMaybe<Posts_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPosts_AggregatedArgs = {
  filter: InputMaybe<Posts_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPosts_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryPosts_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryPosts_Content_NodesArgs = {
  filter: InputMaybe<Posts_Content_Nodes_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPosts_Content_Nodes_AggregatedArgs = {
  filter: InputMaybe<Posts_Content_Nodes_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPosts_Content_Nodes_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryPosts_Content_Nodes_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryPosts_DirectionsArgs = {
  filter: InputMaybe<Posts_Directions_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPosts_Directions_AggregatedArgs = {
  filter: InputMaybe<Posts_Directions_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPosts_Directions_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryPosts_Directions_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryPricesArgs = {
  filter: InputMaybe<Prices_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPrices_AggregatedArgs = {
  filter: InputMaybe<Prices_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPrices_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryPrices_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryPropertiesArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProperties_AggregatedArgs = {
  filter: InputMaybe<Properties_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProperties_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryProperties_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryProperties_FilesArgs = {
  filter: InputMaybe<Properties_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProperties_Files_AggregatedArgs = {
  filter: InputMaybe<Properties_Files_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProperties_Files_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryProperties_Files_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryProperties_Property_Features_ItemArgs = {
  filter: InputMaybe<Properties_Property_Features_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProperties_Property_Features_Item_AggregatedArgs = {
  filter: InputMaybe<Properties_Property_Features_Item_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProperties_Property_Features_Item_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryProperties_Property_Features_Item_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryProperties_UsersArgs = {
  filter: InputMaybe<Properties_Users_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProperties_Users_AggregatedArgs = {
  filter: InputMaybe<Properties_Users_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProperties_Users_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryProperties_Users_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryProperty_FeaturesArgs = {
  filter: InputMaybe<Property_Features_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProperty_Features_AggregatedArgs = {
  filter: InputMaybe<Property_Features_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProperty_Features_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryProperty_Features_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryProperty_Features_ItemArgs = {
  filter: InputMaybe<Property_Features_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProperty_Features_Item_AggregatedArgs = {
  filter: InputMaybe<Property_Features_Item_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProperty_Features_Item_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryProperty_Features_Item_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryRequestsArgs = {
  filter: InputMaybe<Requests_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRequests_AggregatedArgs = {
  filter: InputMaybe<Requests_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRequests_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryRequests_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryReviewsArgs = {
  filter: InputMaybe<Reviews_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryReviews_AggregatedArgs = {
  filter: InputMaybe<Reviews_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryReviews_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryReviews_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryRoom_FeaturesArgs = {
  filter: InputMaybe<Room_Features_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRoom_Features_AggregatedArgs = {
  filter: InputMaybe<Room_Features_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRoom_Features_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryRoom_Features_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryRoom_Features_ItemArgs = {
  filter: InputMaybe<Room_Features_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRoom_Features_Item_AggregatedArgs = {
  filter: InputMaybe<Room_Features_Item_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRoom_Features_Item_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryRoom_Features_Item_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryRoomsArgs = {
  filter: InputMaybe<Rooms_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRooms_AggregatedArgs = {
  filter: InputMaybe<Rooms_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRooms_BedsArgs = {
  filter: InputMaybe<Rooms_Beds_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRooms_Beds_AggregatedArgs = {
  filter: InputMaybe<Rooms_Beds_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRooms_Beds_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryRooms_Beds_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryRooms_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryRooms_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryRooms_FilesArgs = {
  filter: InputMaybe<Rooms_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRooms_Files_AggregatedArgs = {
  filter: InputMaybe<Rooms_Files_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRooms_Files_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryRooms_Files_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryRooms_Room_Features_ItemArgs = {
  filter: InputMaybe<Rooms_Room_Features_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRooms_Room_Features_Item_AggregatedArgs = {
  filter: InputMaybe<Rooms_Room_Features_Item_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRooms_Room_Features_Item_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryRooms_Room_Features_Item_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryRubricsArgs = {
  filter: InputMaybe<Rubrics_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRubrics_AggregatedArgs = {
  filter: InputMaybe<Rubrics_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryRubrics_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryRubrics_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QuerySeoArgs = {
  filter: InputMaybe<Seo_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySeo_AggregatedArgs = {
  filter: InputMaybe<Seo_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySeo_BlocksArgs = {
  filter: InputMaybe<Seo_Blocks_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySeo_Blocks_AggregatedArgs = {
  filter: InputMaybe<Seo_Blocks_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySeo_Blocks_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QuerySeo_Blocks_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QuerySeo_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QuerySeo_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QuerySlidersArgs = {
  filter: InputMaybe<Sliders_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySliders_AggregatedArgs = {
  filter: InputMaybe<Sliders_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySliders_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QuerySliders_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QuerySliders_CategoriesArgs = {
  filter: InputMaybe<Sliders_Categories_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySliders_Categories_AggregatedArgs = {
  filter: InputMaybe<Sliders_Categories_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySliders_Categories_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QuerySliders_Categories_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QuerySliders_DirectionsArgs = {
  filter: InputMaybe<Sliders_Directions_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySliders_Directions_AggregatedArgs = {
  filter: InputMaybe<Sliders_Directions_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySliders_Directions_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QuerySliders_Directions_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QuerySliders_PostsArgs = {
  filter: InputMaybe<Sliders_Posts_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySliders_Posts_AggregatedArgs = {
  filter: InputMaybe<Sliders_Posts_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySliders_Posts_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QuerySliders_Posts_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QuerySliders_PropertiesArgs = {
  filter: InputMaybe<Sliders_Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySliders_Properties_AggregatedArgs = {
  filter: InputMaybe<Sliders_Properties_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySliders_Properties_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QuerySliders_Properties_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryUsersArgs = {
  filter: InputMaybe<Users_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryUsers_AggregatedArgs = {
  filter: InputMaybe<Users_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryUsers_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryUsers_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryUsers_PropertiesArgs = {
  filter: InputMaybe<Users_Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryUsers_Properties_AggregatedArgs = {
  filter: InputMaybe<Users_Properties_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryUsers_Properties_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryUsers_Properties_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryViewsArgs = {
  filter: InputMaybe<Views_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryViews_AggregatedArgs = {
  filter: InputMaybe<Views_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryViews_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryViews_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryWebsitesArgs = {
  filter: InputMaybe<Websites_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryWebsites_AggregatedArgs = {
  filter: InputMaybe<Websites_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryWebsites_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryWebsites_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};

export type Subscription = {
  accordions_mutated: Maybe<Accordions_Mutated>;
  beds_mutated: Maybe<Beds_Mutated>;
  blog_page_mutated: Maybe<Blog_Page_Mutated>;
  categories_mutated: Maybe<Categories_Mutated>;
  directions_mutated: Maybe<Directions_Mutated>;
  directus_files_mutated: Maybe<Directus_Files_Mutated>;
  favorites_mutated: Maybe<Favorites_Mutated>;
  home_page_mutated: Maybe<Home_Page_Mutated>;
  locations_mutated: Maybe<Locations_Mutated>;
  post_image_mutated: Maybe<Post_Image_Mutated>;
  posts_content_nodes_mutated: Maybe<Posts_Content_Nodes_Mutated>;
  posts_directions_mutated: Maybe<Posts_Directions_Mutated>;
  posts_mutated: Maybe<Posts_Mutated>;
  prices_mutated: Maybe<Prices_Mutated>;
  properties_files_mutated: Maybe<Properties_Files_Mutated>;
  properties_mutated: Maybe<Properties_Mutated>;
  properties_property_features_item_mutated: Maybe<Properties_Property_Features_Item_Mutated>;
  properties_users_mutated: Maybe<Properties_Users_Mutated>;
  property_features_item_mutated: Maybe<Property_Features_Item_Mutated>;
  property_features_mutated: Maybe<Property_Features_Mutated>;
  requests_mutated: Maybe<Requests_Mutated>;
  reviews_mutated: Maybe<Reviews_Mutated>;
  room_features_item_mutated: Maybe<Room_Features_Item_Mutated>;
  room_features_mutated: Maybe<Room_Features_Mutated>;
  rooms_beds_mutated: Maybe<Rooms_Beds_Mutated>;
  rooms_files_mutated: Maybe<Rooms_Files_Mutated>;
  rooms_mutated: Maybe<Rooms_Mutated>;
  rooms_room_features_item_mutated: Maybe<Rooms_Room_Features_Item_Mutated>;
  rubrics_mutated: Maybe<Rubrics_Mutated>;
  seo_blocks_mutated: Maybe<Seo_Blocks_Mutated>;
  seo_mutated: Maybe<Seo_Mutated>;
  sliders_categories_mutated: Maybe<Sliders_Categories_Mutated>;
  sliders_directions_mutated: Maybe<Sliders_Directions_Mutated>;
  sliders_mutated: Maybe<Sliders_Mutated>;
  sliders_posts_mutated: Maybe<Sliders_Posts_Mutated>;
  sliders_properties_mutated: Maybe<Sliders_Properties_Mutated>;
  users_mutated: Maybe<Users_Mutated>;
  users_properties_mutated: Maybe<Users_Properties_Mutated>;
  views_mutated: Maybe<Views_Mutated>;
  websites_mutated: Maybe<Websites_Mutated>;
};


export type SubscriptionAccordions_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionBeds_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionBlog_Page_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionCategories_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionDirections_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionDirectus_Files_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionFavorites_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionHome_Page_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionLocations_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionPost_Image_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionPosts_Content_Nodes_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionPosts_Directions_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionPosts_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionPrices_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionProperties_Files_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionProperties_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionProperties_Property_Features_Item_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionProperties_Users_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionProperty_Features_Item_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionProperty_Features_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionRequests_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionReviews_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionRoom_Features_Item_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionRoom_Features_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionRooms_Beds_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionRooms_Files_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionRooms_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionRooms_Room_Features_Item_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionRubrics_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionSeo_Blocks_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionSeo_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionSliders_Categories_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionSliders_Directions_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionSliders_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionSliders_Posts_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionSliders_Properties_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionUsers_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionUsers_Properties_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionViews_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionWebsites_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};

export type Accordions = {
  description: Scalars['String']['output'];
  heading: Maybe<Scalars['String']['output']>;
  property: Maybe<Properties>;
};


export type AccordionsPropertyArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Accordions_Aggregated = {
  avg: Maybe<Accordions_Aggregated_Fields>;
  avgDistinct: Maybe<Accordions_Aggregated_Fields>;
  count: Maybe<Accordions_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Accordions_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Accordions_Aggregated_Fields>;
  min: Maybe<Accordions_Aggregated_Fields>;
  sum: Maybe<Accordions_Aggregated_Fields>;
  sumDistinct: Maybe<Accordions_Aggregated_Fields>;
};

export type Accordions_Aggregated_Count = {
  description: Maybe<Scalars['Int']['output']>;
  heading: Maybe<Scalars['Int']['output']>;
  property: Maybe<Scalars['Int']['output']>;
};

export type Accordions_Aggregated_Fields = {
  property: Maybe<Scalars['Float']['output']>;
};

export type Accordions_Filter = {
  _and: InputMaybe<Array<InputMaybe<Accordions_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Accordions_Filter>>>;
  description: InputMaybe<String_Filter_Operators>;
  heading: InputMaybe<String_Filter_Operators>;
  property: InputMaybe<Properties_Filter>;
};

export type Accordions_Mutated = {
  data: Maybe<Accordions>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Accordions_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Accordions_Filter>>>;
  _none: InputMaybe<Accordions_Filter>;
  _or: InputMaybe<Array<InputMaybe<Accordions_Filter>>>;
  _some: InputMaybe<Accordions_Filter>;
  description: InputMaybe<String_Filter_Operators>;
  heading: InputMaybe<String_Filter_Operators>;
  property: InputMaybe<Properties_Filter>;
};

export type Beds = {
  name: Scalars['String']['output'];
};

export type Beds_Aggregated = {
  count: Maybe<Beds_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Beds_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
};

export type Beds_Aggregated_Count = {
  name: Maybe<Scalars['Int']['output']>;
};

export type Beds_Filter = {
  _and: InputMaybe<Array<InputMaybe<Beds_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Beds_Filter>>>;
  name: InputMaybe<String_Filter_Operators>;
};

export type Beds_Mutated = {
  data: Maybe<Beds>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Blog_Page = {
  seo: Maybe<Seo>;
};


export type Blog_PageSeoArgs = {
  filter: InputMaybe<Seo_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Blog_Page_Mutated = {
  data: Maybe<Blog_Page>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Categories = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  home_page_id: Maybe<Home_Page>;
  name_plural: Scalars['String']['output'];
  name_singular: Scalars['String']['output'];
  poster: Maybe<Directus_Files>;
  properties: Maybe<Array<Maybe<Properties>>>;
  properties_func: Maybe<Count_Functions>;
  service_price: Scalars['Int']['output'];
  slug: Scalars['String']['output'];
};


export type CategoriesHome_Page_IdArgs = {
  filter: InputMaybe<Home_Page_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type CategoriesPosterArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type CategoriesPropertiesArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Categories_Aggregated = {
  avg: Maybe<Categories_Aggregated_Fields>;
  avgDistinct: Maybe<Categories_Aggregated_Fields>;
  count: Maybe<Categories_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Categories_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Categories_Aggregated_Fields>;
  min: Maybe<Categories_Aggregated_Fields>;
  sum: Maybe<Categories_Aggregated_Fields>;
  sumDistinct: Maybe<Categories_Aggregated_Fields>;
};

export type Categories_Aggregated_Count = {
  created_at: Maybe<Scalars['Int']['output']>;
  home_page_id: Maybe<Scalars['Int']['output']>;
  name_plural: Maybe<Scalars['Int']['output']>;
  name_singular: Maybe<Scalars['Int']['output']>;
  poster: Maybe<Scalars['Int']['output']>;
  properties: Maybe<Scalars['Int']['output']>;
  service_price: Maybe<Scalars['Int']['output']>;
  slug: Maybe<Scalars['Int']['output']>;
};

export type Categories_Aggregated_Fields = {
  home_page_id: Maybe<Scalars['Float']['output']>;
  service_price: Maybe<Scalars['Float']['output']>;
};

export type Categories_Filter = {
  _and: InputMaybe<Array<InputMaybe<Categories_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Categories_Filter>>>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  home_page_id: InputMaybe<Home_Page_Filter>;
  name_plural: InputMaybe<String_Filter_Operators>;
  name_singular: InputMaybe<String_Filter_Operators>;
  poster: InputMaybe<Directus_Files_Filter>;
  properties: InputMaybe<Properties_Quantifier_Filter>;
  properties_func: InputMaybe<Count_Function_Filter_Operators>;
  service_price: InputMaybe<Number_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
};

export type Categories_Mutated = {
  data: Maybe<Categories>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Count_Function_Filter_Operators = {
  count: InputMaybe<Number_Filter_Operators>;
};

export type Count_Functions = {
  count: Maybe<Scalars['Int']['output']>;
};

export type Create_Views_Input = {
  id: InputMaybe<Scalars['ID']['input']>;
  property: InputMaybe<Scalars['Int']['input']>;
  viewed_at: InputMaybe<Scalars['Date']['input']>;
  website: InputMaybe<Scalars['Int']['input']>;
};

export type Date_Filter_Operators = {
  _between: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _eq: InputMaybe<Scalars['String']['input']>;
  _gt: InputMaybe<Scalars['String']['input']>;
  _gte: InputMaybe<Scalars['String']['input']>;
  _in: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  _lt: InputMaybe<Scalars['String']['input']>;
  _lte: InputMaybe<Scalars['String']['input']>;
  _nbetween: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _neq: InputMaybe<Scalars['String']['input']>;
  _nin: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  _nnull: InputMaybe<Scalars['Boolean']['input']>;
  _null: InputMaybe<Scalars['Boolean']['input']>;
};

export type Date_Function_Filter_Operators = {
  day: InputMaybe<Number_Filter_Operators>;
  month: InputMaybe<Number_Filter_Operators>;
  week: InputMaybe<Number_Filter_Operators>;
  weekday: InputMaybe<Number_Filter_Operators>;
  year: InputMaybe<Number_Filter_Operators>;
};

export type Date_Functions = {
  day: Maybe<Scalars['Int']['output']>;
  month: Maybe<Scalars['Int']['output']>;
  week: Maybe<Scalars['Int']['output']>;
  weekday: Maybe<Scalars['Int']['output']>;
  year: Maybe<Scalars['Int']['output']>;
};

export type Datetime_Function_Filter_Operators = {
  day: InputMaybe<Number_Filter_Operators>;
  hour: InputMaybe<Number_Filter_Operators>;
  minute: InputMaybe<Number_Filter_Operators>;
  month: InputMaybe<Number_Filter_Operators>;
  second: InputMaybe<Number_Filter_Operators>;
  week: InputMaybe<Number_Filter_Operators>;
  weekday: InputMaybe<Number_Filter_Operators>;
  year: InputMaybe<Number_Filter_Operators>;
};

export type Datetime_Functions = {
  day: Maybe<Scalars['Int']['output']>;
  hour: Maybe<Scalars['Int']['output']>;
  minute: Maybe<Scalars['Int']['output']>;
  month: Maybe<Scalars['Int']['output']>;
  second: Maybe<Scalars['Int']['output']>;
  week: Maybe<Scalars['Int']['output']>;
  weekday: Maybe<Scalars['Int']['output']>;
  year: Maybe<Scalars['Int']['output']>;
};

export type Directions = {
  banner: Maybe<Directus_Files>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  description: Scalars['String']['output'];
  excerpt: Scalars['String']['output'];
  heading: Scalars['String']['output'];
  home_page_featured_id: Maybe<Home_Page>;
  home_page_id: Maybe<Home_Page>;
  id: Scalars['ID']['output'];
  poster: Maybe<Directus_Files>;
  posts: Maybe<Array<Maybe<Posts_Directions>>>;
  posts_func: Maybe<Count_Functions>;
  properties: Maybe<Array<Maybe<Properties>>>;
  properties_func: Maybe<Count_Functions>;
  seo: Maybe<Seo>;
  seo_block: Maybe<Seo_Blocks>;
  short_heading: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  small_poster: Maybe<Directus_Files>;
};


export type DirectionsBannerArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type DirectionsHome_Page_Featured_IdArgs = {
  filter: InputMaybe<Home_Page_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type DirectionsHome_Page_IdArgs = {
  filter: InputMaybe<Home_Page_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type DirectionsPosterArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type DirectionsPostsArgs = {
  filter: InputMaybe<Posts_Directions_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type DirectionsPropertiesArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type DirectionsSeoArgs = {
  filter: InputMaybe<Seo_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type DirectionsSeo_BlockArgs = {
  filter: InputMaybe<Seo_Blocks_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type DirectionsSmall_PosterArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Directions_Aggregated = {
  avg: Maybe<Directions_Aggregated_Fields>;
  avgDistinct: Maybe<Directions_Aggregated_Fields>;
  count: Maybe<Directions_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Directions_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Directions_Aggregated_Fields>;
  min: Maybe<Directions_Aggregated_Fields>;
  sum: Maybe<Directions_Aggregated_Fields>;
  sumDistinct: Maybe<Directions_Aggregated_Fields>;
};

export type Directions_Aggregated_Count = {
  banner: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Int']['output']>;
  description: Maybe<Scalars['Int']['output']>;
  excerpt: Maybe<Scalars['Int']['output']>;
  heading: Maybe<Scalars['Int']['output']>;
  home_page_featured_id: Maybe<Scalars['Int']['output']>;
  home_page_id: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  poster: Maybe<Scalars['Int']['output']>;
  posts: Maybe<Scalars['Int']['output']>;
  properties: Maybe<Scalars['Int']['output']>;
  seo: Maybe<Scalars['Int']['output']>;
  seo_block: Maybe<Scalars['Int']['output']>;
  short_heading: Maybe<Scalars['Int']['output']>;
  slug: Maybe<Scalars['Int']['output']>;
  small_poster: Maybe<Scalars['Int']['output']>;
};

export type Directions_Aggregated_Fields = {
  home_page_featured_id: Maybe<Scalars['Float']['output']>;
  home_page_id: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  seo: Maybe<Scalars['Float']['output']>;
  seo_block: Maybe<Scalars['Float']['output']>;
};

export type Directions_Filter = {
  _and: InputMaybe<Array<InputMaybe<Directions_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Directions_Filter>>>;
  banner: InputMaybe<Directus_Files_Filter>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  description: InputMaybe<String_Filter_Operators>;
  excerpt: InputMaybe<String_Filter_Operators>;
  heading: InputMaybe<String_Filter_Operators>;
  home_page_featured_id: InputMaybe<Home_Page_Filter>;
  home_page_id: InputMaybe<Home_Page_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  poster: InputMaybe<Directus_Files_Filter>;
  posts: InputMaybe<Posts_Directions_Quantifier_Filter>;
  posts_func: InputMaybe<Count_Function_Filter_Operators>;
  properties: InputMaybe<Properties_Quantifier_Filter>;
  properties_func: InputMaybe<Count_Function_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  seo_block: InputMaybe<Seo_Blocks_Filter>;
  short_heading: InputMaybe<String_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
  small_poster: InputMaybe<Directus_Files_Filter>;
};

export type Directions_Mutated = {
  data: Maybe<Directions>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Directions_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Directions_Filter>>>;
  _none: InputMaybe<Directions_Filter>;
  _or: InputMaybe<Array<InputMaybe<Directions_Filter>>>;
  _some: InputMaybe<Directions_Filter>;
  banner: InputMaybe<Directus_Files_Filter>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  description: InputMaybe<String_Filter_Operators>;
  excerpt: InputMaybe<String_Filter_Operators>;
  heading: InputMaybe<String_Filter_Operators>;
  home_page_featured_id: InputMaybe<Home_Page_Filter>;
  home_page_id: InputMaybe<Home_Page_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  poster: InputMaybe<Directus_Files_Filter>;
  posts: InputMaybe<Posts_Directions_Quantifier_Filter>;
  posts_func: InputMaybe<Count_Function_Filter_Operators>;
  properties: InputMaybe<Properties_Quantifier_Filter>;
  properties_func: InputMaybe<Count_Function_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  seo_block: InputMaybe<Seo_Blocks_Filter>;
  short_heading: InputMaybe<String_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
  small_poster: InputMaybe<Directus_Files_Filter>;
};

export type Directus_Files = {
  description: Maybe<Scalars['String']['output']>;
  filename_disk: Maybe<Scalars['String']['output']>;
  folder: Maybe<Scalars['ID']['output']>;
  height: Maybe<Scalars['Int']['output']>;
  rooms: Maybe<Array<Maybe<Rooms_Files>>>;
  rooms_func: Maybe<Count_Functions>;
  width: Maybe<Scalars['Int']['output']>;
};


export type Directus_FilesRoomsArgs = {
  filter: InputMaybe<Rooms_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Directus_Files_Filter = {
  _and: InputMaybe<Array<InputMaybe<Directus_Files_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Directus_Files_Filter>>>;
  description: InputMaybe<String_Filter_Operators>;
  filename_disk: InputMaybe<String_Filter_Operators>;
  folder: InputMaybe<Id_Filter_Operators>;
  height: InputMaybe<Number_Filter_Operators>;
  rooms: InputMaybe<Rooms_Files_Quantifier_Filter>;
  rooms_func: InputMaybe<Count_Function_Filter_Operators>;
  width: InputMaybe<Number_Filter_Operators>;
};

export type Directus_Files_Mutated = {
  data: Maybe<Directus_Files>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Favorites = {
  properties_id: Maybe<Properties>;
  users_id: Maybe<Users>;
};


export type FavoritesProperties_IdArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type FavoritesUsers_IdArgs = {
  filter: InputMaybe<Users_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Favorites_Aggregated = {
  avg: Maybe<Favorites_Aggregated_Fields>;
  avgDistinct: Maybe<Favorites_Aggregated_Fields>;
  count: Maybe<Favorites_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Favorites_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Favorites_Aggregated_Fields>;
  min: Maybe<Favorites_Aggregated_Fields>;
  sum: Maybe<Favorites_Aggregated_Fields>;
  sumDistinct: Maybe<Favorites_Aggregated_Fields>;
};

export type Favorites_Aggregated_Count = {
  properties_id: Maybe<Scalars['Int']['output']>;
  users_id: Maybe<Scalars['Int']['output']>;
};

export type Favorites_Aggregated_Fields = {
  properties_id: Maybe<Scalars['Float']['output']>;
  users_id: Maybe<Scalars['Float']['output']>;
};

export type Favorites_Filter = {
  _and: InputMaybe<Array<InputMaybe<Favorites_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Favorites_Filter>>>;
  properties_id: InputMaybe<Properties_Filter>;
  users_id: InputMaybe<Users_Filter>;
};

export type Favorites_Mutated = {
  data: Maybe<Favorites>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Favorites_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Favorites_Filter>>>;
  _none: InputMaybe<Favorites_Filter>;
  _or: InputMaybe<Array<InputMaybe<Favorites_Filter>>>;
  _some: InputMaybe<Favorites_Filter>;
  properties_id: InputMaybe<Properties_Filter>;
  users_id: InputMaybe<Users_Filter>;
};

export type Home_Page = {
  categories: Maybe<Sliders>;
  directions: Maybe<Sliders>;
  featured_directions: Maybe<Array<Maybe<Directions>>>;
  featured_directions_func: Maybe<Count_Functions>;
  home_categories: Maybe<Sliders>;
  home_directions: Maybe<Sliders>;
  home_posts: Maybe<Sliders>;
  posts: Maybe<Sliders>;
  seo: Maybe<Seo>;
};


export type Home_PageCategoriesArgs = {
  filter: InputMaybe<Sliders_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Home_PageDirectionsArgs = {
  filter: InputMaybe<Sliders_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Home_PageFeatured_DirectionsArgs = {
  filter: InputMaybe<Directions_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Home_PageHome_CategoriesArgs = {
  filter: InputMaybe<Sliders_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Home_PageHome_DirectionsArgs = {
  filter: InputMaybe<Sliders_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Home_PageHome_PostsArgs = {
  filter: InputMaybe<Sliders_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Home_PagePostsArgs = {
  filter: InputMaybe<Sliders_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Home_PageSeoArgs = {
  filter: InputMaybe<Seo_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Home_Page_Filter = {
  _and: InputMaybe<Array<InputMaybe<Home_Page_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Home_Page_Filter>>>;
  categories: InputMaybe<Sliders_Filter>;
  directions: InputMaybe<Sliders_Filter>;
  featured_directions: InputMaybe<Directions_Quantifier_Filter>;
  featured_directions_func: InputMaybe<Count_Function_Filter_Operators>;
  home_categories: InputMaybe<Sliders_Filter>;
  home_directions: InputMaybe<Sliders_Filter>;
  home_posts: InputMaybe<Sliders_Filter>;
  posts: InputMaybe<Sliders_Filter>;
  seo: InputMaybe<Seo_Filter>;
};

export type Home_Page_Mutated = {
  data: Maybe<Home_Page>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Id_Filter_Operators = {
  _contains: InputMaybe<Scalars['ID']['input']>;
  _empty: InputMaybe<Scalars['Boolean']['input']>;
  _ends_with: InputMaybe<Scalars['ID']['input']>;
  _eq: InputMaybe<Scalars['ID']['input']>;
  _icontains: InputMaybe<Scalars['ID']['input']>;
  _iends_with: InputMaybe<Scalars['ID']['input']>;
  _in: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  _istarts_with: InputMaybe<Scalars['ID']['input']>;
  _ncontains: InputMaybe<Scalars['ID']['input']>;
  _nempty: InputMaybe<Scalars['Boolean']['input']>;
  _nends_with: InputMaybe<Scalars['ID']['input']>;
  _neq: InputMaybe<Scalars['ID']['input']>;
  _niends_with: InputMaybe<Scalars['ID']['input']>;
  _nin: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  _nistarts_with: InputMaybe<Scalars['ID']['input']>;
  _nnull: InputMaybe<Scalars['Boolean']['input']>;
  _nstarts_with: InputMaybe<Scalars['ID']['input']>;
  _null: InputMaybe<Scalars['Boolean']['input']>;
  _starts_with: InputMaybe<Scalars['ID']['input']>;
};

export type Locations = {
  city: Scalars['String']['output'];
  full_address: Scalars['String']['output'];
  lat: Scalars['String']['output'];
  lng: Scalars['String']['output'];
};

export type Locations_Aggregated = {
  count: Maybe<Locations_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Locations_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
};

export type Locations_Aggregated_Count = {
  city: Maybe<Scalars['Int']['output']>;
  full_address: Maybe<Scalars['Int']['output']>;
  lat: Maybe<Scalars['Int']['output']>;
  lng: Maybe<Scalars['Int']['output']>;
};

export type Locations_Filter = {
  _and: InputMaybe<Array<InputMaybe<Locations_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Locations_Filter>>>;
  city: InputMaybe<String_Filter_Operators>;
  full_address: InputMaybe<String_Filter_Operators>;
  lat: InputMaybe<String_Filter_Operators>;
  lng: InputMaybe<String_Filter_Operators>;
};

export type Locations_Mutated = {
  data: Maybe<Locations>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Number_Filter_Operators = {
  _between: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _eq: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _gt: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _gte: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _in: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _lt: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _lte: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _nbetween: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _neq: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _nin: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _nnull: InputMaybe<Scalars['Boolean']['input']>;
  _null: InputMaybe<Scalars['Boolean']['input']>;
};

export type Post_Image = {
  alt: Scalars['String']['output'];
  file: Maybe<Directus_Files>;
  id: Scalars['ID']['output'];
};


export type Post_ImageFileArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Post_Image_Aggregated = {
  avg: Maybe<Post_Image_Aggregated_Fields>;
  avgDistinct: Maybe<Post_Image_Aggregated_Fields>;
  count: Maybe<Post_Image_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Post_Image_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Post_Image_Aggregated_Fields>;
  min: Maybe<Post_Image_Aggregated_Fields>;
  sum: Maybe<Post_Image_Aggregated_Fields>;
  sumDistinct: Maybe<Post_Image_Aggregated_Fields>;
};

export type Post_Image_Aggregated_Count = {
  alt: Maybe<Scalars['Int']['output']>;
  file: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
};

export type Post_Image_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
};

export type Post_Image_Filter = {
  _and: InputMaybe<Array<InputMaybe<Post_Image_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Post_Image_Filter>>>;
  alt: InputMaybe<String_Filter_Operators>;
  file: InputMaybe<Directus_Files_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
};

export type Post_Image_Mutated = {
  data: Maybe<Post_Image>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Posts = {
  banner: Maybe<Directus_Files>;
  content: Scalars['JSON']['output'];
  content_func: Maybe<Count_Functions>;
  content_nodes: Maybe<Array<Maybe<Posts_Content_Nodes>>>;
  content_nodes_func: Maybe<Count_Functions>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  directions: Maybe<Array<Maybe<Posts_Directions>>>;
  directions_func: Maybe<Count_Functions>;
  duration: Scalars['Int']['output'];
  excerpt: Scalars['String']['output'];
  home_page_id: Maybe<Home_Page>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  poster: Maybe<Directus_Files>;
  rubric_id: Maybe<Rubrics>;
  sections: Scalars['JSON']['output'];
  sections_func: Maybe<Count_Functions>;
  seo: Maybe<Seo>;
  short_name: Scalars['String']['output'];
  slug: Scalars['String']['output'];
};


export type PostsBannerArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PostsContent_NodesArgs = {
  filter: InputMaybe<Posts_Content_Nodes_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PostsDirectionsArgs = {
  filter: InputMaybe<Posts_Directions_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PostsHome_Page_IdArgs = {
  filter: InputMaybe<Home_Page_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PostsPosterArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PostsRubric_IdArgs = {
  filter: InputMaybe<Rubrics_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PostsSeoArgs = {
  filter: InputMaybe<Seo_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Posts_Aggregated = {
  avg: Maybe<Posts_Aggregated_Fields>;
  avgDistinct: Maybe<Posts_Aggregated_Fields>;
  count: Maybe<Posts_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Posts_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Posts_Aggregated_Fields>;
  min: Maybe<Posts_Aggregated_Fields>;
  sum: Maybe<Posts_Aggregated_Fields>;
  sumDistinct: Maybe<Posts_Aggregated_Fields>;
};

export type Posts_Aggregated_Count = {
  banner: Maybe<Scalars['Int']['output']>;
  content: Maybe<Scalars['Int']['output']>;
  content_nodes: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Int']['output']>;
  directions: Maybe<Scalars['Int']['output']>;
  duration: Maybe<Scalars['Int']['output']>;
  excerpt: Maybe<Scalars['Int']['output']>;
  home_page_id: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  name: Maybe<Scalars['Int']['output']>;
  poster: Maybe<Scalars['Int']['output']>;
  rubric_id: Maybe<Scalars['Int']['output']>;
  sections: Maybe<Scalars['Int']['output']>;
  seo: Maybe<Scalars['Int']['output']>;
  short_name: Maybe<Scalars['Int']['output']>;
  slug: Maybe<Scalars['Int']['output']>;
};

export type Posts_Aggregated_Fields = {
  duration: Maybe<Scalars['Float']['output']>;
  home_page_id: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  rubric_id: Maybe<Scalars['Float']['output']>;
  seo: Maybe<Scalars['Float']['output']>;
};

export type Posts_Content_Nodes = {
  collection: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  item: Maybe<Posts_Content_Nodes_Item_Union>;
  node: Maybe<Scalars['String']['output']>;
  posts_id: Maybe<Posts>;
};


export type Posts_Content_NodesPosts_IdArgs = {
  filter: InputMaybe<Posts_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Posts_Content_Nodes_Aggregated = {
  avg: Maybe<Posts_Content_Nodes_Aggregated_Fields>;
  avgDistinct: Maybe<Posts_Content_Nodes_Aggregated_Fields>;
  count: Maybe<Posts_Content_Nodes_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Posts_Content_Nodes_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Posts_Content_Nodes_Aggregated_Fields>;
  min: Maybe<Posts_Content_Nodes_Aggregated_Fields>;
  sum: Maybe<Posts_Content_Nodes_Aggregated_Fields>;
  sumDistinct: Maybe<Posts_Content_Nodes_Aggregated_Fields>;
};

export type Posts_Content_Nodes_Aggregated_Count = {
  collection: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  item: Maybe<Scalars['Int']['output']>;
  node: Maybe<Scalars['Int']['output']>;
  posts_id: Maybe<Scalars['Int']['output']>;
};

export type Posts_Content_Nodes_Aggregated_Fields = {
  posts_id: Maybe<Scalars['Float']['output']>;
};

export type Posts_Content_Nodes_Filter = {
  _and: InputMaybe<Array<InputMaybe<Posts_Content_Nodes_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Posts_Content_Nodes_Filter>>>;
  collection: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Id_Filter_Operators>;
  item__post_image: InputMaybe<Post_Image_Filter>;
  item__sliders: InputMaybe<Sliders_Filter>;
  node: InputMaybe<String_Filter_Operators>;
  posts_id: InputMaybe<Posts_Filter>;
};

export type Posts_Content_Nodes_Item_Union = Post_Image | Sliders;

export type Posts_Content_Nodes_Mutated = {
  data: Maybe<Posts_Content_Nodes>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Posts_Content_Nodes_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Posts_Content_Nodes_Filter>>>;
  _none: InputMaybe<Posts_Content_Nodes_Filter>;
  _or: InputMaybe<Array<InputMaybe<Posts_Content_Nodes_Filter>>>;
  _some: InputMaybe<Posts_Content_Nodes_Filter>;
  collection: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Id_Filter_Operators>;
  item__post_image: InputMaybe<Post_Image_Filter>;
  item__sliders: InputMaybe<Sliders_Filter>;
  node: InputMaybe<String_Filter_Operators>;
  posts_id: InputMaybe<Posts_Filter>;
};

export type Posts_Directions = {
  directions_id: Maybe<Directions>;
  posts_id: Maybe<Posts>;
};


export type Posts_DirectionsDirections_IdArgs = {
  filter: InputMaybe<Directions_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Posts_DirectionsPosts_IdArgs = {
  filter: InputMaybe<Posts_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Posts_Directions_Aggregated = {
  avg: Maybe<Posts_Directions_Aggregated_Fields>;
  avgDistinct: Maybe<Posts_Directions_Aggregated_Fields>;
  count: Maybe<Posts_Directions_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Posts_Directions_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Posts_Directions_Aggregated_Fields>;
  min: Maybe<Posts_Directions_Aggregated_Fields>;
  sum: Maybe<Posts_Directions_Aggregated_Fields>;
  sumDistinct: Maybe<Posts_Directions_Aggregated_Fields>;
};

export type Posts_Directions_Aggregated_Count = {
  directions_id: Maybe<Scalars['Int']['output']>;
  posts_id: Maybe<Scalars['Int']['output']>;
};

export type Posts_Directions_Aggregated_Fields = {
  directions_id: Maybe<Scalars['Float']['output']>;
  posts_id: Maybe<Scalars['Float']['output']>;
};

export type Posts_Directions_Filter = {
  _and: InputMaybe<Array<InputMaybe<Posts_Directions_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Posts_Directions_Filter>>>;
  directions_id: InputMaybe<Directions_Filter>;
  posts_id: InputMaybe<Posts_Filter>;
};

export type Posts_Directions_Mutated = {
  data: Maybe<Posts_Directions>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Posts_Directions_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Posts_Directions_Filter>>>;
  _none: InputMaybe<Posts_Directions_Filter>;
  _or: InputMaybe<Array<InputMaybe<Posts_Directions_Filter>>>;
  _some: InputMaybe<Posts_Directions_Filter>;
  directions_id: InputMaybe<Directions_Filter>;
  posts_id: InputMaybe<Posts_Filter>;
};

export type Posts_Filter = {
  _and: InputMaybe<Array<InputMaybe<Posts_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Posts_Filter>>>;
  banner: InputMaybe<Directus_Files_Filter>;
  content: InputMaybe<String_Filter_Operators>;
  content_func: InputMaybe<Count_Function_Filter_Operators>;
  content_nodes: InputMaybe<Posts_Content_Nodes_Quantifier_Filter>;
  content_nodes_func: InputMaybe<Count_Function_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  directions: InputMaybe<Posts_Directions_Quantifier_Filter>;
  directions_func: InputMaybe<Count_Function_Filter_Operators>;
  duration: InputMaybe<Number_Filter_Operators>;
  excerpt: InputMaybe<String_Filter_Operators>;
  home_page_id: InputMaybe<Home_Page_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  name: InputMaybe<String_Filter_Operators>;
  poster: InputMaybe<Directus_Files_Filter>;
  rubric_id: InputMaybe<Rubrics_Filter>;
  sections: InputMaybe<String_Filter_Operators>;
  sections_func: InputMaybe<Count_Function_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  short_name: InputMaybe<String_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
};

export type Posts_Mutated = {
  data: Maybe<Posts>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Posts_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Posts_Filter>>>;
  _none: InputMaybe<Posts_Filter>;
  _or: InputMaybe<Array<InputMaybe<Posts_Filter>>>;
  _some: InputMaybe<Posts_Filter>;
  banner: InputMaybe<Directus_Files_Filter>;
  content: InputMaybe<String_Filter_Operators>;
  content_func: InputMaybe<Count_Function_Filter_Operators>;
  content_nodes: InputMaybe<Posts_Content_Nodes_Quantifier_Filter>;
  content_nodes_func: InputMaybe<Count_Function_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  directions: InputMaybe<Posts_Directions_Quantifier_Filter>;
  directions_func: InputMaybe<Count_Function_Filter_Operators>;
  duration: InputMaybe<Number_Filter_Operators>;
  excerpt: InputMaybe<String_Filter_Operators>;
  home_page_id: InputMaybe<Home_Page_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  name: InputMaybe<String_Filter_Operators>;
  poster: InputMaybe<Directus_Files_Filter>;
  rubric_id: InputMaybe<Rubrics_Filter>;
  sections: InputMaybe<String_Filter_Operators>;
  sections_func: InputMaybe<Count_Function_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  short_name: InputMaybe<String_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
};

export type Prices = {
  id: Scalars['ID']['output'];
  month: Scalars['Int']['output'];
  price: Scalars['Int']['output'];
  property: Maybe<Properties>;
  room: Maybe<Rooms>;
  year: Scalars['Int']['output'];
};


export type PricesPropertyArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PricesRoomArgs = {
  filter: InputMaybe<Rooms_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Prices_Aggregated = {
  avg: Maybe<Prices_Aggregated_Fields>;
  avgDistinct: Maybe<Prices_Aggregated_Fields>;
  count: Maybe<Prices_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Prices_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Prices_Aggregated_Fields>;
  min: Maybe<Prices_Aggregated_Fields>;
  sum: Maybe<Prices_Aggregated_Fields>;
  sumDistinct: Maybe<Prices_Aggregated_Fields>;
};

export type Prices_Aggregated_Count = {
  id: Maybe<Scalars['Int']['output']>;
  month: Maybe<Scalars['Int']['output']>;
  price: Maybe<Scalars['Int']['output']>;
  property: Maybe<Scalars['Int']['output']>;
  room: Maybe<Scalars['Int']['output']>;
  year: Maybe<Scalars['Int']['output']>;
};

export type Prices_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  month: Maybe<Scalars['Float']['output']>;
  price: Maybe<Scalars['Float']['output']>;
  property: Maybe<Scalars['Float']['output']>;
  room: Maybe<Scalars['Float']['output']>;
  year: Maybe<Scalars['Float']['output']>;
};

export type Prices_Filter = {
  _and: InputMaybe<Array<InputMaybe<Prices_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Prices_Filter>>>;
  id: InputMaybe<Number_Filter_Operators>;
  month: InputMaybe<Number_Filter_Operators>;
  price: InputMaybe<Number_Filter_Operators>;
  property: InputMaybe<Properties_Filter>;
  room: InputMaybe<Rooms_Filter>;
  year: InputMaybe<Number_Filter_Operators>;
};

export type Prices_Mutated = {
  data: Maybe<Prices>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Prices_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Prices_Filter>>>;
  _none: InputMaybe<Prices_Filter>;
  _or: InputMaybe<Array<InputMaybe<Prices_Filter>>>;
  _some: InputMaybe<Prices_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  month: InputMaybe<Number_Filter_Operators>;
  price: InputMaybe<Number_Filter_Operators>;
  property: InputMaybe<Properties_Filter>;
  room: InputMaybe<Rooms_Filter>;
  year: InputMaybe<Number_Filter_Operators>;
};

export type Properties = {
  accept_animals: Scalars['String']['output'];
  accept_children: Scalars['String']['output'];
  accept_smoking: Scalars['String']['output'];
  arrival: Scalars['Date']['output'];
  arrival_func: Maybe<Time_Functions>;
  average_rating: Maybe<Scalars['Float']['output']>;
  banner: Maybe<Directus_Files>;
  cancellation_policy: Maybe<Scalars['String']['output']>;
  category: Maybe<Categories>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  departure: Scalars['Date']['output'];
  departure_func: Maybe<Time_Functions>;
  description: Scalars['String']['output'];
  direction: Maybe<Directions>;
  faq: Maybe<Array<Maybe<Accordions>>>;
  faq_func: Maybe<Count_Functions>;
  favorited_users: Maybe<Array<Maybe<Favorites>>>;
  favorited_users_func: Maybe<Count_Functions>;
  features: Maybe<Array<Maybe<Properties_Property_Features_Item>>>;
  features_func: Maybe<Count_Functions>;
  files: Maybe<Array<Maybe<Properties_Files>>>;
  files_func: Maybe<Count_Functions>;
  id: Scalars['ID']['output'];
  location: Maybe<Locations>;
  name: Scalars['String']['output'];
  owner: Maybe<Users>;
  paid_until: Maybe<Scalars['Date']['output']>;
  paid_until_func: Maybe<Date_Functions>;
  poster: Maybe<Directus_Files>;
  prepayment: Maybe<Scalars['String']['output']>;
  prices: Maybe<Array<Maybe<Prices>>>;
  prices_func: Maybe<Count_Functions>;
  requests: Maybe<Array<Maybe<Requests>>>;
  requests_func: Maybe<Count_Functions>;
  reviews: Maybe<Array<Maybe<Reviews>>>;
  reviews_func: Maybe<Count_Functions>;
  rooms: Maybe<Array<Maybe<Rooms>>>;
  rooms_func: Maybe<Count_Functions>;
  seo: Maybe<Seo>;
  slug: Scalars['String']['output'];
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  views: Maybe<Array<Maybe<Views>>>;
  views_func: Maybe<Count_Functions>;
};


export type PropertiesBannerArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesCategoryArgs = {
  filter: InputMaybe<Categories_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesDirectionArgs = {
  filter: InputMaybe<Directions_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesFaqArgs = {
  filter: InputMaybe<Accordions_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesFavorited_UsersArgs = {
  filter: InputMaybe<Favorites_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesFeaturesArgs = {
  filter: InputMaybe<Properties_Property_Features_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesFilesArgs = {
  filter: InputMaybe<Properties_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesLocationArgs = {
  filter: InputMaybe<Locations_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesOwnerArgs = {
  filter: InputMaybe<Users_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesPosterArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesPricesArgs = {
  filter: InputMaybe<Prices_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesRequestsArgs = {
  filter: InputMaybe<Requests_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesReviewsArgs = {
  filter: InputMaybe<Reviews_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesRoomsArgs = {
  filter: InputMaybe<Rooms_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesSeoArgs = {
  filter: InputMaybe<Seo_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PropertiesViewsArgs = {
  filter: InputMaybe<Views_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Properties_Aggregated = {
  avg: Maybe<Properties_Aggregated_Fields>;
  avgDistinct: Maybe<Properties_Aggregated_Fields>;
  count: Maybe<Properties_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Properties_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Properties_Aggregated_Fields>;
  min: Maybe<Properties_Aggregated_Fields>;
  sum: Maybe<Properties_Aggregated_Fields>;
  sumDistinct: Maybe<Properties_Aggregated_Fields>;
};

export type Properties_Aggregated_Count = {
  accept_animals: Maybe<Scalars['Int']['output']>;
  accept_children: Maybe<Scalars['Int']['output']>;
  accept_smoking: Maybe<Scalars['Int']['output']>;
  arrival: Maybe<Scalars['Int']['output']>;
  average_rating: Maybe<Scalars['Int']['output']>;
  banner: Maybe<Scalars['Int']['output']>;
  cancellation_policy: Maybe<Scalars['Int']['output']>;
  category: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Int']['output']>;
  departure: Maybe<Scalars['Int']['output']>;
  description: Maybe<Scalars['Int']['output']>;
  direction: Maybe<Scalars['Int']['output']>;
  faq: Maybe<Scalars['Int']['output']>;
  favorited_users: Maybe<Scalars['Int']['output']>;
  features: Maybe<Scalars['Int']['output']>;
  files: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  location: Maybe<Scalars['Int']['output']>;
  name: Maybe<Scalars['Int']['output']>;
  owner: Maybe<Scalars['Int']['output']>;
  paid_until: Maybe<Scalars['Int']['output']>;
  poster: Maybe<Scalars['Int']['output']>;
  prepayment: Maybe<Scalars['Int']['output']>;
  prices: Maybe<Scalars['Int']['output']>;
  requests: Maybe<Scalars['Int']['output']>;
  reviews: Maybe<Scalars['Int']['output']>;
  rooms: Maybe<Scalars['Int']['output']>;
  seo: Maybe<Scalars['Int']['output']>;
  slug: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Int']['output']>;
  views: Maybe<Scalars['Int']['output']>;
};

export type Properties_Aggregated_Fields = {
  average_rating: Maybe<Scalars['Float']['output']>;
  category: Maybe<Scalars['Float']['output']>;
  direction: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  location: Maybe<Scalars['Float']['output']>;
  owner: Maybe<Scalars['Float']['output']>;
  seo: Maybe<Scalars['Float']['output']>;
};

export type Properties_Files = {
  directus_files_id: Maybe<Directus_Files>;
  id: Scalars['ID']['output'];
  properties_id: Maybe<Properties>;
};


export type Properties_FilesDirectus_Files_IdArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Properties_FilesProperties_IdArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Properties_Files_Aggregated = {
  avg: Maybe<Properties_Files_Aggregated_Fields>;
  avgDistinct: Maybe<Properties_Files_Aggregated_Fields>;
  count: Maybe<Properties_Files_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Properties_Files_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Properties_Files_Aggregated_Fields>;
  min: Maybe<Properties_Files_Aggregated_Fields>;
  sum: Maybe<Properties_Files_Aggregated_Fields>;
  sumDistinct: Maybe<Properties_Files_Aggregated_Fields>;
};

export type Properties_Files_Aggregated_Count = {
  directus_files_id: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  properties_id: Maybe<Scalars['Int']['output']>;
};

export type Properties_Files_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  properties_id: Maybe<Scalars['Float']['output']>;
};

export type Properties_Files_Filter = {
  _and: InputMaybe<Array<InputMaybe<Properties_Files_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Properties_Files_Filter>>>;
  directus_files_id: InputMaybe<Directus_Files_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  properties_id: InputMaybe<Properties_Filter>;
};

export type Properties_Files_Mutated = {
  data: Maybe<Properties_Files>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Properties_Files_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Properties_Files_Filter>>>;
  _none: InputMaybe<Properties_Files_Filter>;
  _or: InputMaybe<Array<InputMaybe<Properties_Files_Filter>>>;
  _some: InputMaybe<Properties_Files_Filter>;
  directus_files_id: InputMaybe<Directus_Files_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  properties_id: InputMaybe<Properties_Filter>;
};

export type Properties_Filter = {
  _and: InputMaybe<Array<InputMaybe<Properties_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Properties_Filter>>>;
  accept_animals: InputMaybe<String_Filter_Operators>;
  accept_children: InputMaybe<String_Filter_Operators>;
  accept_smoking: InputMaybe<String_Filter_Operators>;
  arrival: InputMaybe<Date_Filter_Operators>;
  arrival_func: InputMaybe<Time_Function_Filter_Operators>;
  average_rating: InputMaybe<Number_Filter_Operators>;
  banner: InputMaybe<Directus_Files_Filter>;
  cancellation_policy: InputMaybe<String_Filter_Operators>;
  category: InputMaybe<Categories_Filter>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  departure: InputMaybe<Date_Filter_Operators>;
  departure_func: InputMaybe<Time_Function_Filter_Operators>;
  description: InputMaybe<String_Filter_Operators>;
  direction: InputMaybe<Directions_Filter>;
  faq: InputMaybe<Accordions_Quantifier_Filter>;
  faq_func: InputMaybe<Count_Function_Filter_Operators>;
  favorited_users: InputMaybe<Favorites_Quantifier_Filter>;
  favorited_users_func: InputMaybe<Count_Function_Filter_Operators>;
  features: InputMaybe<Properties_Property_Features_Item_Quantifier_Filter>;
  features_func: InputMaybe<Count_Function_Filter_Operators>;
  files: InputMaybe<Properties_Files_Quantifier_Filter>;
  files_func: InputMaybe<Count_Function_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  location: InputMaybe<Locations_Filter>;
  name: InputMaybe<String_Filter_Operators>;
  owner: InputMaybe<Users_Filter>;
  paid_until: InputMaybe<Date_Filter_Operators>;
  paid_until_func: InputMaybe<Date_Function_Filter_Operators>;
  poster: InputMaybe<Directus_Files_Filter>;
  prepayment: InputMaybe<String_Filter_Operators>;
  prices: InputMaybe<Prices_Quantifier_Filter>;
  prices_func: InputMaybe<Count_Function_Filter_Operators>;
  requests: InputMaybe<Requests_Quantifier_Filter>;
  requests_func: InputMaybe<Count_Function_Filter_Operators>;
  reviews: InputMaybe<Reviews_Quantifier_Filter>;
  reviews_func: InputMaybe<Count_Function_Filter_Operators>;
  rooms: InputMaybe<Rooms_Quantifier_Filter>;
  rooms_func: InputMaybe<Count_Function_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  slug: InputMaybe<String_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  views: InputMaybe<Views_Quantifier_Filter>;
  views_func: InputMaybe<Count_Function_Filter_Operators>;
};

export type Properties_Mutated = {
  data: Maybe<Properties>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Properties_Property_Features_Item = {
  properties_id: Maybe<Properties>;
  property_features_item_id: Maybe<Property_Features_Item>;
};


export type Properties_Property_Features_ItemProperties_IdArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Properties_Property_Features_ItemProperty_Features_Item_IdArgs = {
  filter: InputMaybe<Property_Features_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Properties_Property_Features_Item_Aggregated = {
  avg: Maybe<Properties_Property_Features_Item_Aggregated_Fields>;
  avgDistinct: Maybe<Properties_Property_Features_Item_Aggregated_Fields>;
  count: Maybe<Properties_Property_Features_Item_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Properties_Property_Features_Item_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Properties_Property_Features_Item_Aggregated_Fields>;
  min: Maybe<Properties_Property_Features_Item_Aggregated_Fields>;
  sum: Maybe<Properties_Property_Features_Item_Aggregated_Fields>;
  sumDistinct: Maybe<Properties_Property_Features_Item_Aggregated_Fields>;
};

export type Properties_Property_Features_Item_Aggregated_Count = {
  properties_id: Maybe<Scalars['Int']['output']>;
  property_features_item_id: Maybe<Scalars['Int']['output']>;
};

export type Properties_Property_Features_Item_Aggregated_Fields = {
  properties_id: Maybe<Scalars['Float']['output']>;
  property_features_item_id: Maybe<Scalars['Float']['output']>;
};

export type Properties_Property_Features_Item_Filter = {
  _and: InputMaybe<Array<InputMaybe<Properties_Property_Features_Item_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Properties_Property_Features_Item_Filter>>>;
  properties_id: InputMaybe<Properties_Filter>;
  property_features_item_id: InputMaybe<Property_Features_Item_Filter>;
};

export type Properties_Property_Features_Item_Mutated = {
  data: Maybe<Properties_Property_Features_Item>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Properties_Property_Features_Item_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Properties_Property_Features_Item_Filter>>>;
  _none: InputMaybe<Properties_Property_Features_Item_Filter>;
  _or: InputMaybe<Array<InputMaybe<Properties_Property_Features_Item_Filter>>>;
  _some: InputMaybe<Properties_Property_Features_Item_Filter>;
  properties_id: InputMaybe<Properties_Filter>;
  property_features_item_id: InputMaybe<Property_Features_Item_Filter>;
};

export type Properties_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Properties_Filter>>>;
  _none: InputMaybe<Properties_Filter>;
  _or: InputMaybe<Array<InputMaybe<Properties_Filter>>>;
  _some: InputMaybe<Properties_Filter>;
  accept_animals: InputMaybe<String_Filter_Operators>;
  accept_children: InputMaybe<String_Filter_Operators>;
  accept_smoking: InputMaybe<String_Filter_Operators>;
  arrival: InputMaybe<Date_Filter_Operators>;
  arrival_func: InputMaybe<Time_Function_Filter_Operators>;
  average_rating: InputMaybe<Number_Filter_Operators>;
  banner: InputMaybe<Directus_Files_Filter>;
  cancellation_policy: InputMaybe<String_Filter_Operators>;
  category: InputMaybe<Categories_Filter>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  departure: InputMaybe<Date_Filter_Operators>;
  departure_func: InputMaybe<Time_Function_Filter_Operators>;
  description: InputMaybe<String_Filter_Operators>;
  direction: InputMaybe<Directions_Filter>;
  faq: InputMaybe<Accordions_Quantifier_Filter>;
  faq_func: InputMaybe<Count_Function_Filter_Operators>;
  favorited_users: InputMaybe<Favorites_Quantifier_Filter>;
  favorited_users_func: InputMaybe<Count_Function_Filter_Operators>;
  features: InputMaybe<Properties_Property_Features_Item_Quantifier_Filter>;
  features_func: InputMaybe<Count_Function_Filter_Operators>;
  files: InputMaybe<Properties_Files_Quantifier_Filter>;
  files_func: InputMaybe<Count_Function_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  location: InputMaybe<Locations_Filter>;
  name: InputMaybe<String_Filter_Operators>;
  owner: InputMaybe<Users_Filter>;
  paid_until: InputMaybe<Date_Filter_Operators>;
  paid_until_func: InputMaybe<Date_Function_Filter_Operators>;
  poster: InputMaybe<Directus_Files_Filter>;
  prepayment: InputMaybe<String_Filter_Operators>;
  prices: InputMaybe<Prices_Quantifier_Filter>;
  prices_func: InputMaybe<Count_Function_Filter_Operators>;
  requests: InputMaybe<Requests_Quantifier_Filter>;
  requests_func: InputMaybe<Count_Function_Filter_Operators>;
  reviews: InputMaybe<Reviews_Quantifier_Filter>;
  reviews_func: InputMaybe<Count_Function_Filter_Operators>;
  rooms: InputMaybe<Rooms_Quantifier_Filter>;
  rooms_func: InputMaybe<Count_Function_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  slug: InputMaybe<String_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  views: InputMaybe<Views_Quantifier_Filter>;
  views_func: InputMaybe<Count_Function_Filter_Operators>;
};

export type Properties_Users = {
  properties_id: Maybe<Properties>;
  users_id: Maybe<Users>;
};


export type Properties_UsersProperties_IdArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Properties_UsersUsers_IdArgs = {
  filter: InputMaybe<Users_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Properties_Users_Aggregated = {
  avg: Maybe<Properties_Users_Aggregated_Fields>;
  avgDistinct: Maybe<Properties_Users_Aggregated_Fields>;
  count: Maybe<Properties_Users_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Properties_Users_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Properties_Users_Aggregated_Fields>;
  min: Maybe<Properties_Users_Aggregated_Fields>;
  sum: Maybe<Properties_Users_Aggregated_Fields>;
  sumDistinct: Maybe<Properties_Users_Aggregated_Fields>;
};

export type Properties_Users_Aggregated_Count = {
  properties_id: Maybe<Scalars['Int']['output']>;
  users_id: Maybe<Scalars['Int']['output']>;
};

export type Properties_Users_Aggregated_Fields = {
  properties_id: Maybe<Scalars['Float']['output']>;
  users_id: Maybe<Scalars['Float']['output']>;
};

export type Properties_Users_Filter = {
  _and: InputMaybe<Array<InputMaybe<Properties_Users_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Properties_Users_Filter>>>;
  properties_id: InputMaybe<Properties_Filter>;
  users_id: InputMaybe<Users_Filter>;
};

export type Properties_Users_Mutated = {
  data: Maybe<Properties_Users>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Property_Features = {
  items: Maybe<Array<Maybe<Property_Features_Item>>>;
  items_func: Maybe<Count_Functions>;
  name: Scalars['String']['output'];
};


export type Property_FeaturesItemsArgs = {
  filter: InputMaybe<Property_Features_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Property_Features_Aggregated = {
  count: Maybe<Property_Features_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Property_Features_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
};

export type Property_Features_Aggregated_Count = {
  items: Maybe<Scalars['Int']['output']>;
  name: Maybe<Scalars['Int']['output']>;
};

export type Property_Features_Filter = {
  _and: InputMaybe<Array<InputMaybe<Property_Features_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Property_Features_Filter>>>;
  items: InputMaybe<Property_Features_Item_Quantifier_Filter>;
  items_func: InputMaybe<Count_Function_Filter_Operators>;
  name: InputMaybe<String_Filter_Operators>;
};

export type Property_Features_Item = {
  group_id: Maybe<Property_Features>;
  icon: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  slug: Scalars['String']['output'];
};


export type Property_Features_ItemGroup_IdArgs = {
  filter: InputMaybe<Property_Features_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Property_Features_Item_Aggregated = {
  avg: Maybe<Property_Features_Item_Aggregated_Fields>;
  avgDistinct: Maybe<Property_Features_Item_Aggregated_Fields>;
  count: Maybe<Property_Features_Item_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Property_Features_Item_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Property_Features_Item_Aggregated_Fields>;
  min: Maybe<Property_Features_Item_Aggregated_Fields>;
  sum: Maybe<Property_Features_Item_Aggregated_Fields>;
  sumDistinct: Maybe<Property_Features_Item_Aggregated_Fields>;
};

export type Property_Features_Item_Aggregated_Count = {
  group_id: Maybe<Scalars['Int']['output']>;
  icon: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  name: Maybe<Scalars['Int']['output']>;
  slug: Maybe<Scalars['Int']['output']>;
};

export type Property_Features_Item_Aggregated_Fields = {
  group_id: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
};

export type Property_Features_Item_Filter = {
  _and: InputMaybe<Array<InputMaybe<Property_Features_Item_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Property_Features_Item_Filter>>>;
  group_id: InputMaybe<Property_Features_Filter>;
  icon: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  name: InputMaybe<String_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
};

export type Property_Features_Item_Mutated = {
  data: Maybe<Property_Features_Item>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Property_Features_Item_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Property_Features_Item_Filter>>>;
  _none: InputMaybe<Property_Features_Item_Filter>;
  _or: InputMaybe<Array<InputMaybe<Property_Features_Item_Filter>>>;
  _some: InputMaybe<Property_Features_Item_Filter>;
  group_id: InputMaybe<Property_Features_Filter>;
  icon: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  name: InputMaybe<String_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
};

export type Property_Features_Mutated = {
  data: Maybe<Property_Features>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Requests = {
  comment: Maybe<Scalars['String']['output']>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  entry_date: Scalars['Date']['output'];
  entry_date_func: Maybe<Date_Functions>;
  exit_date: Scalars['Date']['output'];
  exit_date_func: Maybe<Date_Functions>;
  guests_count: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  phone: Scalars['String']['output'];
  property: Maybe<Properties>;
  room: Maybe<Rooms>;
  status: Maybe<Scalars['String']['output']>;
  user: Maybe<Users>;
  website: Maybe<Scalars['Int']['output']>;
};


export type RequestsPropertyArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type RequestsRoomArgs = {
  filter: InputMaybe<Rooms_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type RequestsUserArgs = {
  filter: InputMaybe<Users_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Requests_Aggregated = {
  avg: Maybe<Requests_Aggregated_Fields>;
  avgDistinct: Maybe<Requests_Aggregated_Fields>;
  count: Maybe<Requests_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Requests_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Requests_Aggregated_Fields>;
  min: Maybe<Requests_Aggregated_Fields>;
  sum: Maybe<Requests_Aggregated_Fields>;
  sumDistinct: Maybe<Requests_Aggregated_Fields>;
};

export type Requests_Aggregated_Count = {
  comment: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Int']['output']>;
  entry_date: Maybe<Scalars['Int']['output']>;
  exit_date: Maybe<Scalars['Int']['output']>;
  guests_count: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  name: Maybe<Scalars['Int']['output']>;
  phone: Maybe<Scalars['Int']['output']>;
  property: Maybe<Scalars['Int']['output']>;
  room: Maybe<Scalars['Int']['output']>;
  status: Maybe<Scalars['Int']['output']>;
  user: Maybe<Scalars['Int']['output']>;
  website: Maybe<Scalars['Int']['output']>;
};

export type Requests_Aggregated_Fields = {
  guests_count: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  property: Maybe<Scalars['Float']['output']>;
  room: Maybe<Scalars['Float']['output']>;
  user: Maybe<Scalars['Float']['output']>;
  website: Maybe<Scalars['Float']['output']>;
};

export type Requests_Filter = {
  _and: InputMaybe<Array<InputMaybe<Requests_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Requests_Filter>>>;
  comment: InputMaybe<String_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  entry_date: InputMaybe<Date_Filter_Operators>;
  entry_date_func: InputMaybe<Date_Function_Filter_Operators>;
  exit_date: InputMaybe<Date_Filter_Operators>;
  exit_date_func: InputMaybe<Date_Function_Filter_Operators>;
  guests_count: InputMaybe<Number_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  name: InputMaybe<String_Filter_Operators>;
  phone: InputMaybe<String_Filter_Operators>;
  property: InputMaybe<Properties_Filter>;
  room: InputMaybe<Rooms_Filter>;
  status: InputMaybe<String_Filter_Operators>;
  user: InputMaybe<Users_Filter>;
  website: InputMaybe<Number_Filter_Operators>;
};

export type Requests_Mutated = {
  data: Maybe<Requests>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Requests_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Requests_Filter>>>;
  _none: InputMaybe<Requests_Filter>;
  _or: InputMaybe<Array<InputMaybe<Requests_Filter>>>;
  _some: InputMaybe<Requests_Filter>;
  comment: InputMaybe<String_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  entry_date: InputMaybe<Date_Filter_Operators>;
  entry_date_func: InputMaybe<Date_Function_Filter_Operators>;
  exit_date: InputMaybe<Date_Filter_Operators>;
  exit_date_func: InputMaybe<Date_Function_Filter_Operators>;
  guests_count: InputMaybe<Number_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  name: InputMaybe<String_Filter_Operators>;
  phone: InputMaybe<String_Filter_Operators>;
  property: InputMaybe<Properties_Filter>;
  room: InputMaybe<Rooms_Filter>;
  status: InputMaybe<String_Filter_Operators>;
  user: InputMaybe<Users_Filter>;
  website: InputMaybe<Number_Filter_Operators>;
};

export type Reviews = {
  author: Maybe<Users>;
  comment: Scalars['String']['output'];
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  id: Scalars['ID']['output'];
  property: Maybe<Properties>;
  rating: Scalars['Int']['output'];
  reply: Maybe<Scalars['String']['output']>;
  status: Maybe<Scalars['String']['output']>;
};


export type ReviewsAuthorArgs = {
  filter: InputMaybe<Users_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type ReviewsPropertyArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Reviews_Aggregated = {
  avg: Maybe<Reviews_Aggregated_Fields>;
  avgDistinct: Maybe<Reviews_Aggregated_Fields>;
  count: Maybe<Reviews_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Reviews_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Reviews_Aggregated_Fields>;
  min: Maybe<Reviews_Aggregated_Fields>;
  sum: Maybe<Reviews_Aggregated_Fields>;
  sumDistinct: Maybe<Reviews_Aggregated_Fields>;
};

export type Reviews_Aggregated_Count = {
  author: Maybe<Scalars['Int']['output']>;
  comment: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  property: Maybe<Scalars['Int']['output']>;
  rating: Maybe<Scalars['Int']['output']>;
  reply: Maybe<Scalars['Int']['output']>;
  status: Maybe<Scalars['Int']['output']>;
};

export type Reviews_Aggregated_Fields = {
  author: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  property: Maybe<Scalars['Float']['output']>;
  rating: Maybe<Scalars['Float']['output']>;
};

export type Reviews_Filter = {
  _and: InputMaybe<Array<InputMaybe<Reviews_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Reviews_Filter>>>;
  author: InputMaybe<Users_Filter>;
  comment: InputMaybe<String_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  property: InputMaybe<Properties_Filter>;
  rating: InputMaybe<Number_Filter_Operators>;
  reply: InputMaybe<String_Filter_Operators>;
  status: InputMaybe<String_Filter_Operators>;
};

export type Reviews_Mutated = {
  data: Maybe<Reviews>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Reviews_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Reviews_Filter>>>;
  _none: InputMaybe<Reviews_Filter>;
  _or: InputMaybe<Array<InputMaybe<Reviews_Filter>>>;
  _some: InputMaybe<Reviews_Filter>;
  author: InputMaybe<Users_Filter>;
  comment: InputMaybe<String_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  property: InputMaybe<Properties_Filter>;
  rating: InputMaybe<Number_Filter_Operators>;
  reply: InputMaybe<String_Filter_Operators>;
  status: InputMaybe<String_Filter_Operators>;
};

export type Room_Features = {
  items: Maybe<Array<Maybe<Room_Features_Item>>>;
  items_func: Maybe<Count_Functions>;
  name: Scalars['String']['output'];
};


export type Room_FeaturesItemsArgs = {
  filter: InputMaybe<Room_Features_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Room_Features_Aggregated = {
  count: Maybe<Room_Features_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Room_Features_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
};

export type Room_Features_Aggregated_Count = {
  items: Maybe<Scalars['Int']['output']>;
  name: Maybe<Scalars['Int']['output']>;
};

export type Room_Features_Filter = {
  _and: InputMaybe<Array<InputMaybe<Room_Features_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Room_Features_Filter>>>;
  items: InputMaybe<Room_Features_Item_Quantifier_Filter>;
  items_func: InputMaybe<Count_Function_Filter_Operators>;
  name: InputMaybe<String_Filter_Operators>;
};

export type Room_Features_Item = {
  group_id: Maybe<Room_Features>;
  icon: Scalars['String']['output'];
  name: Scalars['String']['output'];
  rooms: Maybe<Array<Maybe<Rooms_Room_Features_Item>>>;
  rooms_func: Maybe<Count_Functions>;
  slug: Scalars['String']['output'];
};


export type Room_Features_ItemGroup_IdArgs = {
  filter: InputMaybe<Room_Features_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Room_Features_ItemRoomsArgs = {
  filter: InputMaybe<Rooms_Room_Features_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Room_Features_Item_Aggregated = {
  avg: Maybe<Room_Features_Item_Aggregated_Fields>;
  avgDistinct: Maybe<Room_Features_Item_Aggregated_Fields>;
  count: Maybe<Room_Features_Item_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Room_Features_Item_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Room_Features_Item_Aggregated_Fields>;
  min: Maybe<Room_Features_Item_Aggregated_Fields>;
  sum: Maybe<Room_Features_Item_Aggregated_Fields>;
  sumDistinct: Maybe<Room_Features_Item_Aggregated_Fields>;
};

export type Room_Features_Item_Aggregated_Count = {
  group_id: Maybe<Scalars['Int']['output']>;
  icon: Maybe<Scalars['Int']['output']>;
  name: Maybe<Scalars['Int']['output']>;
  rooms: Maybe<Scalars['Int']['output']>;
  slug: Maybe<Scalars['Int']['output']>;
};

export type Room_Features_Item_Aggregated_Fields = {
  group_id: Maybe<Scalars['Float']['output']>;
};

export type Room_Features_Item_Filter = {
  _and: InputMaybe<Array<InputMaybe<Room_Features_Item_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Room_Features_Item_Filter>>>;
  group_id: InputMaybe<Room_Features_Filter>;
  icon: InputMaybe<String_Filter_Operators>;
  name: InputMaybe<String_Filter_Operators>;
  rooms: InputMaybe<Rooms_Room_Features_Item_Quantifier_Filter>;
  rooms_func: InputMaybe<Count_Function_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
};

export type Room_Features_Item_Mutated = {
  data: Maybe<Room_Features_Item>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Room_Features_Item_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Room_Features_Item_Filter>>>;
  _none: InputMaybe<Room_Features_Item_Filter>;
  _or: InputMaybe<Array<InputMaybe<Room_Features_Item_Filter>>>;
  _some: InputMaybe<Room_Features_Item_Filter>;
  group_id: InputMaybe<Room_Features_Filter>;
  icon: InputMaybe<String_Filter_Operators>;
  name: InputMaybe<String_Filter_Operators>;
  rooms: InputMaybe<Rooms_Room_Features_Item_Quantifier_Filter>;
  rooms_func: InputMaybe<Count_Function_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
};

export type Room_Features_Mutated = {
  data: Maybe<Room_Features>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Rooms = {
  area: Scalars['Int']['output'];
  beds: Maybe<Array<Maybe<Rooms_Beds>>>;
  beds_func: Maybe<Count_Functions>;
  extra_beds_count: Scalars['Int']['output'];
  features: Maybe<Array<Maybe<Rooms_Room_Features_Item>>>;
  features_func: Maybe<Count_Functions>;
  files: Maybe<Array<Maybe<Rooms_Files>>>;
  files_func: Maybe<Count_Functions>;
  guests_count: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  prices: Maybe<Array<Maybe<Prices>>>;
  prices_func: Maybe<Count_Functions>;
  property_id: Maybe<Properties>;
  requests: Maybe<Array<Maybe<Requests>>>;
  requests_func: Maybe<Count_Functions>;
  rooms_count: Scalars['Int']['output'];
};


export type RoomsBedsArgs = {
  filter: InputMaybe<Rooms_Beds_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type RoomsFeaturesArgs = {
  filter: InputMaybe<Rooms_Room_Features_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type RoomsFilesArgs = {
  filter: InputMaybe<Rooms_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type RoomsPricesArgs = {
  filter: InputMaybe<Prices_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type RoomsProperty_IdArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type RoomsRequestsArgs = {
  filter: InputMaybe<Requests_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Rooms_Aggregated = {
  avg: Maybe<Rooms_Aggregated_Fields>;
  avgDistinct: Maybe<Rooms_Aggregated_Fields>;
  count: Maybe<Rooms_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Rooms_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Rooms_Aggregated_Fields>;
  min: Maybe<Rooms_Aggregated_Fields>;
  sum: Maybe<Rooms_Aggregated_Fields>;
  sumDistinct: Maybe<Rooms_Aggregated_Fields>;
};

export type Rooms_Aggregated_Count = {
  area: Maybe<Scalars['Int']['output']>;
  beds: Maybe<Scalars['Int']['output']>;
  extra_beds_count: Maybe<Scalars['Int']['output']>;
  features: Maybe<Scalars['Int']['output']>;
  files: Maybe<Scalars['Int']['output']>;
  guests_count: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  name: Maybe<Scalars['Int']['output']>;
  prices: Maybe<Scalars['Int']['output']>;
  property_id: Maybe<Scalars['Int']['output']>;
  requests: Maybe<Scalars['Int']['output']>;
  rooms_count: Maybe<Scalars['Int']['output']>;
};

export type Rooms_Aggregated_Fields = {
  area: Maybe<Scalars['Float']['output']>;
  extra_beds_count: Maybe<Scalars['Float']['output']>;
  guests_count: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  property_id: Maybe<Scalars['Float']['output']>;
  rooms_count: Maybe<Scalars['Float']['output']>;
};

export type Rooms_Beds = {
  bed: Maybe<Beds>;
  count: Scalars['Int']['output'];
  room_id: Maybe<Rooms>;
};


export type Rooms_BedsBedArgs = {
  filter: InputMaybe<Beds_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Rooms_BedsRoom_IdArgs = {
  filter: InputMaybe<Rooms_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Rooms_Beds_Aggregated = {
  avg: Maybe<Rooms_Beds_Aggregated_Fields>;
  avgDistinct: Maybe<Rooms_Beds_Aggregated_Fields>;
  count: Maybe<Rooms_Beds_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Rooms_Beds_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Rooms_Beds_Aggregated_Fields>;
  min: Maybe<Rooms_Beds_Aggregated_Fields>;
  sum: Maybe<Rooms_Beds_Aggregated_Fields>;
  sumDistinct: Maybe<Rooms_Beds_Aggregated_Fields>;
};

export type Rooms_Beds_Aggregated_Count = {
  bed: Maybe<Scalars['Int']['output']>;
  count: Maybe<Scalars['Int']['output']>;
  room_id: Maybe<Scalars['Int']['output']>;
};

export type Rooms_Beds_Aggregated_Fields = {
  bed: Maybe<Scalars['Float']['output']>;
  count: Maybe<Scalars['Float']['output']>;
  room_id: Maybe<Scalars['Float']['output']>;
};

export type Rooms_Beds_Filter = {
  _and: InputMaybe<Array<InputMaybe<Rooms_Beds_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Rooms_Beds_Filter>>>;
  bed: InputMaybe<Beds_Filter>;
  count: InputMaybe<Number_Filter_Operators>;
  room_id: InputMaybe<Rooms_Filter>;
};

export type Rooms_Beds_Mutated = {
  data: Maybe<Rooms_Beds>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Rooms_Beds_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Rooms_Beds_Filter>>>;
  _none: InputMaybe<Rooms_Beds_Filter>;
  _or: InputMaybe<Array<InputMaybe<Rooms_Beds_Filter>>>;
  _some: InputMaybe<Rooms_Beds_Filter>;
  bed: InputMaybe<Beds_Filter>;
  count: InputMaybe<Number_Filter_Operators>;
  room_id: InputMaybe<Rooms_Filter>;
};

export type Rooms_Files = {
  directus_files_id: Maybe<Directus_Files>;
  rooms_id: Maybe<Rooms>;
};


export type Rooms_FilesDirectus_Files_IdArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Rooms_FilesRooms_IdArgs = {
  filter: InputMaybe<Rooms_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Rooms_Files_Aggregated = {
  avg: Maybe<Rooms_Files_Aggregated_Fields>;
  avgDistinct: Maybe<Rooms_Files_Aggregated_Fields>;
  count: Maybe<Rooms_Files_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Rooms_Files_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Rooms_Files_Aggregated_Fields>;
  min: Maybe<Rooms_Files_Aggregated_Fields>;
  sum: Maybe<Rooms_Files_Aggregated_Fields>;
  sumDistinct: Maybe<Rooms_Files_Aggregated_Fields>;
};

export type Rooms_Files_Aggregated_Count = {
  directus_files_id: Maybe<Scalars['Int']['output']>;
  rooms_id: Maybe<Scalars['Int']['output']>;
};

export type Rooms_Files_Aggregated_Fields = {
  rooms_id: Maybe<Scalars['Float']['output']>;
};

export type Rooms_Files_Filter = {
  _and: InputMaybe<Array<InputMaybe<Rooms_Files_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Rooms_Files_Filter>>>;
  directus_files_id: InputMaybe<Directus_Files_Filter>;
  rooms_id: InputMaybe<Rooms_Filter>;
};

export type Rooms_Files_Mutated = {
  data: Maybe<Rooms_Files>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Rooms_Files_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Rooms_Files_Filter>>>;
  _none: InputMaybe<Rooms_Files_Filter>;
  _or: InputMaybe<Array<InputMaybe<Rooms_Files_Filter>>>;
  _some: InputMaybe<Rooms_Files_Filter>;
  directus_files_id: InputMaybe<Directus_Files_Filter>;
  rooms_id: InputMaybe<Rooms_Filter>;
};

export type Rooms_Filter = {
  _and: InputMaybe<Array<InputMaybe<Rooms_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Rooms_Filter>>>;
  area: InputMaybe<Number_Filter_Operators>;
  beds: InputMaybe<Rooms_Beds_Quantifier_Filter>;
  beds_func: InputMaybe<Count_Function_Filter_Operators>;
  extra_beds_count: InputMaybe<Number_Filter_Operators>;
  features: InputMaybe<Rooms_Room_Features_Item_Quantifier_Filter>;
  features_func: InputMaybe<Count_Function_Filter_Operators>;
  files: InputMaybe<Rooms_Files_Quantifier_Filter>;
  files_func: InputMaybe<Count_Function_Filter_Operators>;
  guests_count: InputMaybe<Number_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  name: InputMaybe<String_Filter_Operators>;
  prices: InputMaybe<Prices_Quantifier_Filter>;
  prices_func: InputMaybe<Count_Function_Filter_Operators>;
  property_id: InputMaybe<Properties_Filter>;
  requests: InputMaybe<Requests_Quantifier_Filter>;
  requests_func: InputMaybe<Count_Function_Filter_Operators>;
  rooms_count: InputMaybe<Number_Filter_Operators>;
};

export type Rooms_Mutated = {
  data: Maybe<Rooms>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Rooms_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Rooms_Filter>>>;
  _none: InputMaybe<Rooms_Filter>;
  _or: InputMaybe<Array<InputMaybe<Rooms_Filter>>>;
  _some: InputMaybe<Rooms_Filter>;
  area: InputMaybe<Number_Filter_Operators>;
  beds: InputMaybe<Rooms_Beds_Quantifier_Filter>;
  beds_func: InputMaybe<Count_Function_Filter_Operators>;
  extra_beds_count: InputMaybe<Number_Filter_Operators>;
  features: InputMaybe<Rooms_Room_Features_Item_Quantifier_Filter>;
  features_func: InputMaybe<Count_Function_Filter_Operators>;
  files: InputMaybe<Rooms_Files_Quantifier_Filter>;
  files_func: InputMaybe<Count_Function_Filter_Operators>;
  guests_count: InputMaybe<Number_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  name: InputMaybe<String_Filter_Operators>;
  prices: InputMaybe<Prices_Quantifier_Filter>;
  prices_func: InputMaybe<Count_Function_Filter_Operators>;
  property_id: InputMaybe<Properties_Filter>;
  requests: InputMaybe<Requests_Quantifier_Filter>;
  requests_func: InputMaybe<Count_Function_Filter_Operators>;
  rooms_count: InputMaybe<Number_Filter_Operators>;
};

export type Rooms_Room_Features_Item = {
  room_features_item_id: Maybe<Room_Features_Item>;
  rooms_id: Maybe<Rooms>;
};


export type Rooms_Room_Features_ItemRoom_Features_Item_IdArgs = {
  filter: InputMaybe<Room_Features_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Rooms_Room_Features_ItemRooms_IdArgs = {
  filter: InputMaybe<Rooms_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Rooms_Room_Features_Item_Aggregated = {
  avg: Maybe<Rooms_Room_Features_Item_Aggregated_Fields>;
  avgDistinct: Maybe<Rooms_Room_Features_Item_Aggregated_Fields>;
  count: Maybe<Rooms_Room_Features_Item_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Rooms_Room_Features_Item_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Rooms_Room_Features_Item_Aggregated_Fields>;
  min: Maybe<Rooms_Room_Features_Item_Aggregated_Fields>;
  sum: Maybe<Rooms_Room_Features_Item_Aggregated_Fields>;
  sumDistinct: Maybe<Rooms_Room_Features_Item_Aggregated_Fields>;
};

export type Rooms_Room_Features_Item_Aggregated_Count = {
  room_features_item_id: Maybe<Scalars['Int']['output']>;
  rooms_id: Maybe<Scalars['Int']['output']>;
};

export type Rooms_Room_Features_Item_Aggregated_Fields = {
  room_features_item_id: Maybe<Scalars['Float']['output']>;
  rooms_id: Maybe<Scalars['Float']['output']>;
};

export type Rooms_Room_Features_Item_Filter = {
  _and: InputMaybe<Array<InputMaybe<Rooms_Room_Features_Item_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Rooms_Room_Features_Item_Filter>>>;
  room_features_item_id: InputMaybe<Room_Features_Item_Filter>;
  rooms_id: InputMaybe<Rooms_Filter>;
};

export type Rooms_Room_Features_Item_Mutated = {
  data: Maybe<Rooms_Room_Features_Item>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Rooms_Room_Features_Item_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Rooms_Room_Features_Item_Filter>>>;
  _none: InputMaybe<Rooms_Room_Features_Item_Filter>;
  _or: InputMaybe<Array<InputMaybe<Rooms_Room_Features_Item_Filter>>>;
  _some: InputMaybe<Rooms_Room_Features_Item_Filter>;
  room_features_item_id: InputMaybe<Room_Features_Item_Filter>;
  rooms_id: InputMaybe<Rooms_Filter>;
};

export type Rubrics = {
  name: Scalars['String']['output'];
  posts: Maybe<Array<Maybe<Posts>>>;
  posts_func: Maybe<Count_Functions>;
  seo: Maybe<Seo>;
  slug: Scalars['String']['output'];
};


export type RubricsPostsArgs = {
  filter: InputMaybe<Posts_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type RubricsSeoArgs = {
  filter: InputMaybe<Seo_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Rubrics_Aggregated = {
  avg: Maybe<Rubrics_Aggregated_Fields>;
  avgDistinct: Maybe<Rubrics_Aggregated_Fields>;
  count: Maybe<Rubrics_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Rubrics_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Rubrics_Aggregated_Fields>;
  min: Maybe<Rubrics_Aggregated_Fields>;
  sum: Maybe<Rubrics_Aggregated_Fields>;
  sumDistinct: Maybe<Rubrics_Aggregated_Fields>;
};

export type Rubrics_Aggregated_Count = {
  name: Maybe<Scalars['Int']['output']>;
  posts: Maybe<Scalars['Int']['output']>;
  seo: Maybe<Scalars['Int']['output']>;
  slug: Maybe<Scalars['Int']['output']>;
};

export type Rubrics_Aggregated_Fields = {
  seo: Maybe<Scalars['Float']['output']>;
};

export type Rubrics_Filter = {
  _and: InputMaybe<Array<InputMaybe<Rubrics_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Rubrics_Filter>>>;
  name: InputMaybe<String_Filter_Operators>;
  posts: InputMaybe<Posts_Quantifier_Filter>;
  posts_func: InputMaybe<Count_Function_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  slug: InputMaybe<String_Filter_Operators>;
};

export type Rubrics_Mutated = {
  data: Maybe<Rubrics>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Seo = {
  description: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type Seo_Aggregated = {
  count: Maybe<Seo_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Seo_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
};

export type Seo_Aggregated_Count = {
  description: Maybe<Scalars['Int']['output']>;
  title: Maybe<Scalars['Int']['output']>;
};

export type Seo_Blocks = {
  description: Maybe<Scalars['String']['output']>;
};

export type Seo_Blocks_Aggregated = {
  count: Maybe<Seo_Blocks_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Seo_Blocks_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
};

export type Seo_Blocks_Aggregated_Count = {
  description: Maybe<Scalars['Int']['output']>;
};

export type Seo_Blocks_Filter = {
  _and: InputMaybe<Array<InputMaybe<Seo_Blocks_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Seo_Blocks_Filter>>>;
  description: InputMaybe<String_Filter_Operators>;
};

export type Seo_Blocks_Mutated = {
  data: Maybe<Seo_Blocks>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Seo_Filter = {
  _and: InputMaybe<Array<InputMaybe<Seo_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Seo_Filter>>>;
  description: InputMaybe<String_Filter_Operators>;
  title: InputMaybe<String_Filter_Operators>;
};

export type Seo_Mutated = {
  data: Maybe<Seo>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Sliders = {
  categories: Maybe<Array<Maybe<Sliders_Categories>>>;
  categories_func: Maybe<Count_Functions>;
  description: Maybe<Scalars['String']['output']>;
  directions: Maybe<Array<Maybe<Sliders_Directions>>>;
  directions_func: Maybe<Count_Functions>;
  heading: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  posts: Maybe<Array<Maybe<Sliders_Posts>>>;
  posts_func: Maybe<Count_Functions>;
  properties: Maybe<Array<Maybe<Sliders_Properties>>>;
  properties_func: Maybe<Count_Functions>;
  slogan: Maybe<Scalars['String']['output']>;
};


export type SlidersCategoriesArgs = {
  filter: InputMaybe<Sliders_Categories_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type SlidersDirectionsArgs = {
  filter: InputMaybe<Sliders_Directions_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type SlidersPostsArgs = {
  filter: InputMaybe<Sliders_Posts_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type SlidersPropertiesArgs = {
  filter: InputMaybe<Sliders_Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Sliders_Aggregated = {
  avg: Maybe<Sliders_Aggregated_Fields>;
  avgDistinct: Maybe<Sliders_Aggregated_Fields>;
  count: Maybe<Sliders_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Sliders_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Sliders_Aggregated_Fields>;
  min: Maybe<Sliders_Aggregated_Fields>;
  sum: Maybe<Sliders_Aggregated_Fields>;
  sumDistinct: Maybe<Sliders_Aggregated_Fields>;
};

export type Sliders_Aggregated_Count = {
  categories: Maybe<Scalars['Int']['output']>;
  description: Maybe<Scalars['Int']['output']>;
  directions: Maybe<Scalars['Int']['output']>;
  heading: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  posts: Maybe<Scalars['Int']['output']>;
  properties: Maybe<Scalars['Int']['output']>;
  slogan: Maybe<Scalars['Int']['output']>;
};

export type Sliders_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
};

export type Sliders_Categories = {
  categories_id: Maybe<Categories>;
  id: Scalars['ID']['output'];
  sliders_id: Maybe<Sliders>;
};


export type Sliders_CategoriesCategories_IdArgs = {
  filter: InputMaybe<Categories_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Sliders_CategoriesSliders_IdArgs = {
  filter: InputMaybe<Sliders_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Sliders_Categories_Aggregated = {
  avg: Maybe<Sliders_Categories_Aggregated_Fields>;
  avgDistinct: Maybe<Sliders_Categories_Aggregated_Fields>;
  count: Maybe<Sliders_Categories_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Sliders_Categories_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Sliders_Categories_Aggregated_Fields>;
  min: Maybe<Sliders_Categories_Aggregated_Fields>;
  sum: Maybe<Sliders_Categories_Aggregated_Fields>;
  sumDistinct: Maybe<Sliders_Categories_Aggregated_Fields>;
};

export type Sliders_Categories_Aggregated_Count = {
  categories_id: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  sliders_id: Maybe<Scalars['Int']['output']>;
};

export type Sliders_Categories_Aggregated_Fields = {
  categories_id: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  sliders_id: Maybe<Scalars['Float']['output']>;
};

export type Sliders_Categories_Filter = {
  _and: InputMaybe<Array<InputMaybe<Sliders_Categories_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Sliders_Categories_Filter>>>;
  categories_id: InputMaybe<Categories_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  sliders_id: InputMaybe<Sliders_Filter>;
};

export type Sliders_Categories_Mutated = {
  data: Maybe<Sliders_Categories>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Sliders_Categories_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Sliders_Categories_Filter>>>;
  _none: InputMaybe<Sliders_Categories_Filter>;
  _or: InputMaybe<Array<InputMaybe<Sliders_Categories_Filter>>>;
  _some: InputMaybe<Sliders_Categories_Filter>;
  categories_id: InputMaybe<Categories_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  sliders_id: InputMaybe<Sliders_Filter>;
};

export type Sliders_Directions = {
  directions_id: Maybe<Directions>;
  id: Scalars['ID']['output'];
  sliders_id: Maybe<Sliders>;
};


export type Sliders_DirectionsDirections_IdArgs = {
  filter: InputMaybe<Directions_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Sliders_DirectionsSliders_IdArgs = {
  filter: InputMaybe<Sliders_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Sliders_Directions_Aggregated = {
  avg: Maybe<Sliders_Directions_Aggregated_Fields>;
  avgDistinct: Maybe<Sliders_Directions_Aggregated_Fields>;
  count: Maybe<Sliders_Directions_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Sliders_Directions_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Sliders_Directions_Aggregated_Fields>;
  min: Maybe<Sliders_Directions_Aggregated_Fields>;
  sum: Maybe<Sliders_Directions_Aggregated_Fields>;
  sumDistinct: Maybe<Sliders_Directions_Aggregated_Fields>;
};

export type Sliders_Directions_Aggregated_Count = {
  directions_id: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  sliders_id: Maybe<Scalars['Int']['output']>;
};

export type Sliders_Directions_Aggregated_Fields = {
  directions_id: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  sliders_id: Maybe<Scalars['Float']['output']>;
};

export type Sliders_Directions_Filter = {
  _and: InputMaybe<Array<InputMaybe<Sliders_Directions_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Sliders_Directions_Filter>>>;
  directions_id: InputMaybe<Directions_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  sliders_id: InputMaybe<Sliders_Filter>;
};

export type Sliders_Directions_Mutated = {
  data: Maybe<Sliders_Directions>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Sliders_Directions_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Sliders_Directions_Filter>>>;
  _none: InputMaybe<Sliders_Directions_Filter>;
  _or: InputMaybe<Array<InputMaybe<Sliders_Directions_Filter>>>;
  _some: InputMaybe<Sliders_Directions_Filter>;
  directions_id: InputMaybe<Directions_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  sliders_id: InputMaybe<Sliders_Filter>;
};

export type Sliders_Filter = {
  _and: InputMaybe<Array<InputMaybe<Sliders_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Sliders_Filter>>>;
  categories: InputMaybe<Sliders_Categories_Quantifier_Filter>;
  categories_func: InputMaybe<Count_Function_Filter_Operators>;
  description: InputMaybe<String_Filter_Operators>;
  directions: InputMaybe<Sliders_Directions_Quantifier_Filter>;
  directions_func: InputMaybe<Count_Function_Filter_Operators>;
  heading: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  posts: InputMaybe<Sliders_Posts_Quantifier_Filter>;
  posts_func: InputMaybe<Count_Function_Filter_Operators>;
  properties: InputMaybe<Sliders_Properties_Quantifier_Filter>;
  properties_func: InputMaybe<Count_Function_Filter_Operators>;
  slogan: InputMaybe<String_Filter_Operators>;
};

export type Sliders_Mutated = {
  data: Maybe<Sliders>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Sliders_Posts = {
  id: Scalars['ID']['output'];
  posts_id: Maybe<Posts>;
  sliders_id: Maybe<Sliders>;
};


export type Sliders_PostsPosts_IdArgs = {
  filter: InputMaybe<Posts_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Sliders_PostsSliders_IdArgs = {
  filter: InputMaybe<Sliders_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Sliders_Posts_Aggregated = {
  avg: Maybe<Sliders_Posts_Aggregated_Fields>;
  avgDistinct: Maybe<Sliders_Posts_Aggregated_Fields>;
  count: Maybe<Sliders_Posts_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Sliders_Posts_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Sliders_Posts_Aggregated_Fields>;
  min: Maybe<Sliders_Posts_Aggregated_Fields>;
  sum: Maybe<Sliders_Posts_Aggregated_Fields>;
  sumDistinct: Maybe<Sliders_Posts_Aggregated_Fields>;
};

export type Sliders_Posts_Aggregated_Count = {
  id: Maybe<Scalars['Int']['output']>;
  posts_id: Maybe<Scalars['Int']['output']>;
  sliders_id: Maybe<Scalars['Int']['output']>;
};

export type Sliders_Posts_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  posts_id: Maybe<Scalars['Float']['output']>;
  sliders_id: Maybe<Scalars['Float']['output']>;
};

export type Sliders_Posts_Filter = {
  _and: InputMaybe<Array<InputMaybe<Sliders_Posts_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Sliders_Posts_Filter>>>;
  id: InputMaybe<Number_Filter_Operators>;
  posts_id: InputMaybe<Posts_Filter>;
  sliders_id: InputMaybe<Sliders_Filter>;
};

export type Sliders_Posts_Mutated = {
  data: Maybe<Sliders_Posts>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Sliders_Posts_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Sliders_Posts_Filter>>>;
  _none: InputMaybe<Sliders_Posts_Filter>;
  _or: InputMaybe<Array<InputMaybe<Sliders_Posts_Filter>>>;
  _some: InputMaybe<Sliders_Posts_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  posts_id: InputMaybe<Posts_Filter>;
  sliders_id: InputMaybe<Sliders_Filter>;
};

export type Sliders_Properties = {
  id: Scalars['ID']['output'];
  properties_id: Maybe<Properties>;
  sliders_id: Maybe<Sliders>;
};


export type Sliders_PropertiesProperties_IdArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Sliders_PropertiesSliders_IdArgs = {
  filter: InputMaybe<Sliders_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Sliders_Properties_Aggregated = {
  avg: Maybe<Sliders_Properties_Aggregated_Fields>;
  avgDistinct: Maybe<Sliders_Properties_Aggregated_Fields>;
  count: Maybe<Sliders_Properties_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Sliders_Properties_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Sliders_Properties_Aggregated_Fields>;
  min: Maybe<Sliders_Properties_Aggregated_Fields>;
  sum: Maybe<Sliders_Properties_Aggregated_Fields>;
  sumDistinct: Maybe<Sliders_Properties_Aggregated_Fields>;
};

export type Sliders_Properties_Aggregated_Count = {
  id: Maybe<Scalars['Int']['output']>;
  properties_id: Maybe<Scalars['Int']['output']>;
  sliders_id: Maybe<Scalars['Int']['output']>;
};

export type Sliders_Properties_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  properties_id: Maybe<Scalars['Float']['output']>;
  sliders_id: Maybe<Scalars['Float']['output']>;
};

export type Sliders_Properties_Filter = {
  _and: InputMaybe<Array<InputMaybe<Sliders_Properties_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Sliders_Properties_Filter>>>;
  id: InputMaybe<Number_Filter_Operators>;
  properties_id: InputMaybe<Properties_Filter>;
  sliders_id: InputMaybe<Sliders_Filter>;
};

export type Sliders_Properties_Mutated = {
  data: Maybe<Sliders_Properties>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Sliders_Properties_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Sliders_Properties_Filter>>>;
  _none: InputMaybe<Sliders_Properties_Filter>;
  _or: InputMaybe<Array<InputMaybe<Sliders_Properties_Filter>>>;
  _some: InputMaybe<Sliders_Properties_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  properties_id: InputMaybe<Properties_Filter>;
  sliders_id: InputMaybe<Sliders_Filter>;
};

export type String_Filter_Operators = {
  _contains: InputMaybe<Scalars['String']['input']>;
  _empty: InputMaybe<Scalars['Boolean']['input']>;
  _ends_with: InputMaybe<Scalars['String']['input']>;
  _eq: InputMaybe<Scalars['String']['input']>;
  _icontains: InputMaybe<Scalars['String']['input']>;
  _iends_with: InputMaybe<Scalars['String']['input']>;
  _in: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  _istarts_with: InputMaybe<Scalars['String']['input']>;
  _ncontains: InputMaybe<Scalars['String']['input']>;
  _nempty: InputMaybe<Scalars['Boolean']['input']>;
  _nends_with: InputMaybe<Scalars['String']['input']>;
  _neq: InputMaybe<Scalars['String']['input']>;
  _niends_with: InputMaybe<Scalars['String']['input']>;
  _nin: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  _nistarts_with: InputMaybe<Scalars['String']['input']>;
  _nnull: InputMaybe<Scalars['Boolean']['input']>;
  _nstarts_with: InputMaybe<Scalars['String']['input']>;
  _null: InputMaybe<Scalars['Boolean']['input']>;
  _starts_with: InputMaybe<Scalars['String']['input']>;
};

export type Time_Function_Filter_Operators = {
  hour: InputMaybe<Number_Filter_Operators>;
  minute: InputMaybe<Number_Filter_Operators>;
  second: InputMaybe<Number_Filter_Operators>;
};

export type Time_Functions = {
  hour: Maybe<Scalars['Int']['output']>;
  minute: Maybe<Scalars['Int']['output']>;
  second: Maybe<Scalars['Int']['output']>;
};

export type Users = {
  avatar: Maybe<Directus_Files>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  email: Scalars['String']['output'];
  favorites: Maybe<Array<Maybe<Favorites>>>;
  favorites_func: Maybe<Count_Functions>;
  first_name: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  last_name: Scalars['String']['output'];
  max: Maybe<Scalars['String']['output']>;
  phone: Scalars['String']['output'];
  properties: Maybe<Array<Maybe<Properties>>>;
  properties_func: Maybe<Count_Functions>;
  requests: Maybe<Array<Maybe<Requests>>>;
  requests_func: Maybe<Count_Functions>;
  reviews: Maybe<Array<Maybe<Reviews>>>;
  reviews_func: Maybe<Count_Functions>;
  telegram: Maybe<Scalars['String']['output']>;
  website: Maybe<Scalars['String']['output']>;
  whatsapp: Maybe<Scalars['String']['output']>;
};


export type UsersAvatarArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type UsersFavoritesArgs = {
  filter: InputMaybe<Favorites_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type UsersPropertiesArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type UsersRequestsArgs = {
  filter: InputMaybe<Requests_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type UsersReviewsArgs = {
  filter: InputMaybe<Reviews_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Users_Aggregated = {
  avg: Maybe<Users_Aggregated_Fields>;
  avgDistinct: Maybe<Users_Aggregated_Fields>;
  count: Maybe<Users_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Users_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Users_Aggregated_Fields>;
  min: Maybe<Users_Aggregated_Fields>;
  sum: Maybe<Users_Aggregated_Fields>;
  sumDistinct: Maybe<Users_Aggregated_Fields>;
};

export type Users_Aggregated_Count = {
  avatar: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Int']['output']>;
  email: Maybe<Scalars['Int']['output']>;
  favorites: Maybe<Scalars['Int']['output']>;
  first_name: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  last_name: Maybe<Scalars['Int']['output']>;
  max: Maybe<Scalars['Int']['output']>;
  phone: Maybe<Scalars['Int']['output']>;
  properties: Maybe<Scalars['Int']['output']>;
  requests: Maybe<Scalars['Int']['output']>;
  reviews: Maybe<Scalars['Int']['output']>;
  telegram: Maybe<Scalars['Int']['output']>;
  website: Maybe<Scalars['Int']['output']>;
  whatsapp: Maybe<Scalars['Int']['output']>;
};

export type Users_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
};

export type Users_Filter = {
  _and: InputMaybe<Array<InputMaybe<Users_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Users_Filter>>>;
  avatar: InputMaybe<Directus_Files_Filter>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  email: InputMaybe<String_Filter_Operators>;
  favorites: InputMaybe<Favorites_Quantifier_Filter>;
  favorites_func: InputMaybe<Count_Function_Filter_Operators>;
  first_name: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  last_name: InputMaybe<String_Filter_Operators>;
  max: InputMaybe<String_Filter_Operators>;
  phone: InputMaybe<String_Filter_Operators>;
  properties: InputMaybe<Properties_Quantifier_Filter>;
  properties_func: InputMaybe<Count_Function_Filter_Operators>;
  requests: InputMaybe<Requests_Quantifier_Filter>;
  requests_func: InputMaybe<Count_Function_Filter_Operators>;
  reviews: InputMaybe<Reviews_Quantifier_Filter>;
  reviews_func: InputMaybe<Count_Function_Filter_Operators>;
  telegram: InputMaybe<String_Filter_Operators>;
  website: InputMaybe<String_Filter_Operators>;
  whatsapp: InputMaybe<String_Filter_Operators>;
};

export type Users_Mutated = {
  data: Maybe<Users>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Users_Properties = {
  properties_id: Maybe<Properties>;
  users_id: Maybe<Users>;
};


export type Users_PropertiesProperties_IdArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Users_PropertiesUsers_IdArgs = {
  filter: InputMaybe<Users_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Users_Properties_Aggregated = {
  avg: Maybe<Users_Properties_Aggregated_Fields>;
  avgDistinct: Maybe<Users_Properties_Aggregated_Fields>;
  count: Maybe<Users_Properties_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Users_Properties_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Users_Properties_Aggregated_Fields>;
  min: Maybe<Users_Properties_Aggregated_Fields>;
  sum: Maybe<Users_Properties_Aggregated_Fields>;
  sumDistinct: Maybe<Users_Properties_Aggregated_Fields>;
};

export type Users_Properties_Aggregated_Count = {
  properties_id: Maybe<Scalars['Int']['output']>;
  users_id: Maybe<Scalars['Int']['output']>;
};

export type Users_Properties_Aggregated_Fields = {
  properties_id: Maybe<Scalars['Float']['output']>;
  users_id: Maybe<Scalars['Float']['output']>;
};

export type Users_Properties_Filter = {
  _and: InputMaybe<Array<InputMaybe<Users_Properties_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Users_Properties_Filter>>>;
  properties_id: InputMaybe<Properties_Filter>;
  users_id: InputMaybe<Users_Filter>;
};

export type Users_Properties_Mutated = {
  data: Maybe<Users_Properties>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Version_Accordions = {
  description: Scalars['String']['output'];
  heading: Maybe<Scalars['String']['output']>;
  property: Maybe<Scalars['JSON']['output']>;
};

export type Version_Beds = {
  name: Scalars['String']['output'];
};

export type Version_Blog_Page = {
  seo: Maybe<Scalars['JSON']['output']>;
};

export type Version_Categories = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  home_page_id: Maybe<Scalars['JSON']['output']>;
  name_plural: Scalars['String']['output'];
  name_singular: Scalars['String']['output'];
  poster: Maybe<Scalars['JSON']['output']>;
  properties: Maybe<Scalars['JSON']['output']>;
  properties_func: Maybe<Count_Functions>;
  service_price: Scalars['Int']['output'];
  slug: Scalars['String']['output'];
};

export type Version_Directions = {
  banner: Maybe<Scalars['JSON']['output']>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  description: Scalars['String']['output'];
  excerpt: Scalars['String']['output'];
  heading: Scalars['String']['output'];
  home_page_featured_id: Maybe<Scalars['JSON']['output']>;
  home_page_id: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  poster: Maybe<Scalars['JSON']['output']>;
  posts: Maybe<Scalars['JSON']['output']>;
  posts_func: Maybe<Count_Functions>;
  properties: Maybe<Scalars['JSON']['output']>;
  properties_func: Maybe<Count_Functions>;
  seo: Maybe<Scalars['JSON']['output']>;
  seo_block: Maybe<Scalars['JSON']['output']>;
  short_heading: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  small_poster: Maybe<Scalars['JSON']['output']>;
};

export type Version_Favorites = {
  properties_id: Maybe<Scalars['JSON']['output']>;
  users_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Home_Page = {
  categories: Maybe<Scalars['JSON']['output']>;
  directions: Maybe<Scalars['JSON']['output']>;
  featured_directions: Maybe<Scalars['JSON']['output']>;
  featured_directions_func: Maybe<Count_Functions>;
  home_categories: Maybe<Scalars['JSON']['output']>;
  home_directions: Maybe<Scalars['JSON']['output']>;
  home_posts: Maybe<Scalars['JSON']['output']>;
  posts: Maybe<Scalars['JSON']['output']>;
  seo: Maybe<Scalars['JSON']['output']>;
};

export type Version_Locations = {
  city: Scalars['String']['output'];
  full_address: Scalars['String']['output'];
  lat: Scalars['String']['output'];
  lng: Scalars['String']['output'];
};

export type Version_Post_Image = {
  alt: Scalars['String']['output'];
  file: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
};

export type Version_Posts = {
  banner: Maybe<Scalars['JSON']['output']>;
  content: Scalars['JSON']['output'];
  content_func: Maybe<Count_Functions>;
  content_nodes: Maybe<Scalars['JSON']['output']>;
  content_nodes_func: Maybe<Count_Functions>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  directions: Maybe<Scalars['JSON']['output']>;
  directions_func: Maybe<Count_Functions>;
  duration: Scalars['Int']['output'];
  excerpt: Scalars['String']['output'];
  home_page_id: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  poster: Maybe<Scalars['JSON']['output']>;
  rubric_id: Maybe<Scalars['JSON']['output']>;
  sections: Scalars['JSON']['output'];
  sections_func: Maybe<Count_Functions>;
  seo: Maybe<Scalars['JSON']['output']>;
  short_name: Scalars['String']['output'];
  slug: Scalars['String']['output'];
};

export type Version_Posts_Content_Nodes = {
  collection: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  item: Maybe<Scalars['String']['output']>;
  node: Maybe<Scalars['String']['output']>;
  posts_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Posts_Directions = {
  directions_id: Maybe<Scalars['JSON']['output']>;
  posts_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Prices = {
  id: Scalars['ID']['output'];
  month: Scalars['Int']['output'];
  price: Scalars['Int']['output'];
  property: Maybe<Scalars['JSON']['output']>;
  room: Maybe<Scalars['JSON']['output']>;
  year: Scalars['Int']['output'];
};

export type Version_Properties = {
  accept_animals: Scalars['String']['output'];
  accept_children: Scalars['String']['output'];
  accept_smoking: Scalars['String']['output'];
  arrival: Scalars['Date']['output'];
  arrival_func: Maybe<Time_Functions>;
  average_rating: Maybe<Scalars['Float']['output']>;
  banner: Maybe<Scalars['JSON']['output']>;
  cancellation_policy: Maybe<Scalars['String']['output']>;
  category: Maybe<Scalars['JSON']['output']>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  departure: Scalars['Date']['output'];
  departure_func: Maybe<Time_Functions>;
  description: Scalars['String']['output'];
  direction: Maybe<Scalars['JSON']['output']>;
  faq: Maybe<Scalars['JSON']['output']>;
  faq_func: Maybe<Count_Functions>;
  favorited_users: Maybe<Scalars['JSON']['output']>;
  favorited_users_func: Maybe<Count_Functions>;
  features: Maybe<Scalars['JSON']['output']>;
  features_func: Maybe<Count_Functions>;
  files: Maybe<Scalars['JSON']['output']>;
  files_func: Maybe<Count_Functions>;
  id: Scalars['ID']['output'];
  location: Maybe<Scalars['JSON']['output']>;
  name: Scalars['String']['output'];
  owner: Maybe<Scalars['JSON']['output']>;
  paid_until: Maybe<Scalars['Date']['output']>;
  paid_until_func: Maybe<Date_Functions>;
  poster: Maybe<Scalars['JSON']['output']>;
  prepayment: Maybe<Scalars['String']['output']>;
  prices: Maybe<Scalars['JSON']['output']>;
  prices_func: Maybe<Count_Functions>;
  requests: Maybe<Scalars['JSON']['output']>;
  requests_func: Maybe<Count_Functions>;
  reviews: Maybe<Scalars['JSON']['output']>;
  reviews_func: Maybe<Count_Functions>;
  rooms: Maybe<Scalars['JSON']['output']>;
  rooms_func: Maybe<Count_Functions>;
  seo: Maybe<Scalars['JSON']['output']>;
  slug: Scalars['String']['output'];
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  views: Maybe<Scalars['JSON']['output']>;
  views_func: Maybe<Count_Functions>;
};

export type Version_Properties_Files = {
  directus_files_id: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  properties_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Properties_Property_Features_Item = {
  properties_id: Maybe<Scalars['JSON']['output']>;
  property_features_item_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Properties_Users = {
  properties_id: Maybe<Scalars['JSON']['output']>;
  users_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Property_Features = {
  items: Maybe<Scalars['JSON']['output']>;
  items_func: Maybe<Count_Functions>;
  name: Scalars['String']['output'];
};

export type Version_Property_Features_Item = {
  group_id: Maybe<Scalars['JSON']['output']>;
  icon: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  slug: Scalars['String']['output'];
};

export type Version_Requests = {
  comment: Maybe<Scalars['String']['output']>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  entry_date: Scalars['Date']['output'];
  entry_date_func: Maybe<Date_Functions>;
  exit_date: Scalars['Date']['output'];
  exit_date_func: Maybe<Date_Functions>;
  guests_count: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  phone: Scalars['String']['output'];
  property: Maybe<Scalars['JSON']['output']>;
  room: Maybe<Scalars['JSON']['output']>;
  status: Maybe<Scalars['String']['output']>;
  user: Maybe<Scalars['JSON']['output']>;
  website: Maybe<Scalars['Int']['output']>;
};

export type Version_Reviews = {
  author: Maybe<Scalars['JSON']['output']>;
  comment: Scalars['String']['output'];
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  id: Scalars['ID']['output'];
  property: Maybe<Scalars['JSON']['output']>;
  rating: Scalars['Int']['output'];
  reply: Maybe<Scalars['String']['output']>;
  status: Maybe<Scalars['String']['output']>;
};

export type Version_Room_Features = {
  items: Maybe<Scalars['JSON']['output']>;
  items_func: Maybe<Count_Functions>;
  name: Scalars['String']['output'];
};

export type Version_Room_Features_Item = {
  group_id: Maybe<Scalars['JSON']['output']>;
  icon: Scalars['String']['output'];
  name: Scalars['String']['output'];
  rooms: Maybe<Scalars['JSON']['output']>;
  rooms_func: Maybe<Count_Functions>;
  slug: Scalars['String']['output'];
};

export type Version_Rooms = {
  area: Scalars['Int']['output'];
  beds: Maybe<Scalars['JSON']['output']>;
  beds_func: Maybe<Count_Functions>;
  extra_beds_count: Scalars['Int']['output'];
  features: Maybe<Scalars['JSON']['output']>;
  features_func: Maybe<Count_Functions>;
  files: Maybe<Scalars['JSON']['output']>;
  files_func: Maybe<Count_Functions>;
  guests_count: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  prices: Maybe<Scalars['JSON']['output']>;
  prices_func: Maybe<Count_Functions>;
  property_id: Maybe<Scalars['JSON']['output']>;
  requests: Maybe<Scalars['JSON']['output']>;
  requests_func: Maybe<Count_Functions>;
  rooms_count: Scalars['Int']['output'];
};

export type Version_Rooms_Beds = {
  bed: Maybe<Scalars['JSON']['output']>;
  count: Scalars['Int']['output'];
  room_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Rooms_Files = {
  directus_files_id: Maybe<Scalars['JSON']['output']>;
  rooms_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Rooms_Room_Features_Item = {
  room_features_item_id: Maybe<Scalars['JSON']['output']>;
  rooms_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Rubrics = {
  name: Scalars['String']['output'];
  posts: Maybe<Scalars['JSON']['output']>;
  posts_func: Maybe<Count_Functions>;
  seo: Maybe<Scalars['JSON']['output']>;
  slug: Scalars['String']['output'];
};

export type Version_Seo = {
  description: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type Version_Seo_Blocks = {
  description: Maybe<Scalars['String']['output']>;
};

export type Version_Sliders = {
  categories: Maybe<Scalars['JSON']['output']>;
  categories_func: Maybe<Count_Functions>;
  description: Maybe<Scalars['String']['output']>;
  directions: Maybe<Scalars['JSON']['output']>;
  directions_func: Maybe<Count_Functions>;
  heading: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  posts: Maybe<Scalars['JSON']['output']>;
  posts_func: Maybe<Count_Functions>;
  properties: Maybe<Scalars['JSON']['output']>;
  properties_func: Maybe<Count_Functions>;
  slogan: Maybe<Scalars['String']['output']>;
};

export type Version_Sliders_Categories = {
  categories_id: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  sliders_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Sliders_Directions = {
  directions_id: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  sliders_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Sliders_Posts = {
  id: Scalars['ID']['output'];
  posts_id: Maybe<Scalars['JSON']['output']>;
  sliders_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Sliders_Properties = {
  id: Scalars['ID']['output'];
  properties_id: Maybe<Scalars['JSON']['output']>;
  sliders_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Users = {
  avatar: Maybe<Scalars['JSON']['output']>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  email: Scalars['String']['output'];
  favorites: Maybe<Scalars['JSON']['output']>;
  favorites_func: Maybe<Count_Functions>;
  first_name: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  last_name: Scalars['String']['output'];
  max: Maybe<Scalars['String']['output']>;
  phone: Scalars['String']['output'];
  properties: Maybe<Scalars['JSON']['output']>;
  properties_func: Maybe<Count_Functions>;
  requests: Maybe<Scalars['JSON']['output']>;
  requests_func: Maybe<Count_Functions>;
  reviews: Maybe<Scalars['JSON']['output']>;
  reviews_func: Maybe<Count_Functions>;
  telegram: Maybe<Scalars['String']['output']>;
  website: Maybe<Scalars['String']['output']>;
  whatsapp: Maybe<Scalars['String']['output']>;
};

export type Version_Users_Properties = {
  properties_id: Maybe<Scalars['JSON']['output']>;
  users_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Views = {
  id: Maybe<Scalars['ID']['output']>;
  property: Maybe<Scalars['Int']['output']>;
  viewed_at: Maybe<Scalars['Date']['output']>;
  website: Maybe<Scalars['Int']['output']>;
};

export type Version_Websites = {
  id: Scalars['ID']['output'];
  property: Maybe<Scalars['JSON']['output']>;
  subdomain: Scalars['String']['output'];
};

export type Views = {
  id: Scalars['ID']['output'];
  property: Maybe<Properties>;
  viewed_at: Maybe<Scalars['Date']['output']>;
  viewed_at_func: Maybe<Datetime_Functions>;
  website: Maybe<Scalars['Int']['output']>;
};


export type ViewsPropertyArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Views_Aggregated = {
  avg: Maybe<Views_Aggregated_Fields>;
  avgDistinct: Maybe<Views_Aggregated_Fields>;
  count: Maybe<Views_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Views_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Views_Aggregated_Fields>;
  min: Maybe<Views_Aggregated_Fields>;
  sum: Maybe<Views_Aggregated_Fields>;
  sumDistinct: Maybe<Views_Aggregated_Fields>;
};

export type Views_Aggregated_Count = {
  id: Maybe<Scalars['Int']['output']>;
  property: Maybe<Scalars['Int']['output']>;
  viewed_at: Maybe<Scalars['Int']['output']>;
  website: Maybe<Scalars['Int']['output']>;
};

export type Views_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  property: Maybe<Scalars['Float']['output']>;
  website: Maybe<Scalars['Float']['output']>;
};

export type Views_Filter = {
  _and: InputMaybe<Array<InputMaybe<Views_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Views_Filter>>>;
  id: InputMaybe<Number_Filter_Operators>;
  property: InputMaybe<Properties_Filter>;
  viewed_at: InputMaybe<Date_Filter_Operators>;
  viewed_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  website: InputMaybe<Number_Filter_Operators>;
};

export type Views_Mutated = {
  data: Maybe<Views>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Views_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Views_Filter>>>;
  _none: InputMaybe<Views_Filter>;
  _or: InputMaybe<Array<InputMaybe<Views_Filter>>>;
  _some: InputMaybe<Views_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  property: InputMaybe<Properties_Filter>;
  viewed_at: InputMaybe<Date_Filter_Operators>;
  viewed_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  website: InputMaybe<Number_Filter_Operators>;
};

export type Websites = {
  id: Scalars['ID']['output'];
  property: Maybe<Properties>;
  subdomain: Scalars['String']['output'];
};


export type WebsitesPropertyArgs = {
  filter: InputMaybe<Properties_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Websites_Aggregated = {
  avg: Maybe<Websites_Aggregated_Fields>;
  avgDistinct: Maybe<Websites_Aggregated_Fields>;
  count: Maybe<Websites_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Websites_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Websites_Aggregated_Fields>;
  min: Maybe<Websites_Aggregated_Fields>;
  sum: Maybe<Websites_Aggregated_Fields>;
  sumDistinct: Maybe<Websites_Aggregated_Fields>;
};

export type Websites_Aggregated_Count = {
  id: Maybe<Scalars['Int']['output']>;
  property: Maybe<Scalars['Int']['output']>;
  subdomain: Maybe<Scalars['Int']['output']>;
};

export type Websites_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  property: Maybe<Scalars['Float']['output']>;
};

export type Websites_Filter = {
  _and: InputMaybe<Array<InputMaybe<Websites_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Websites_Filter>>>;
  id: InputMaybe<Number_Filter_Operators>;
  property: InputMaybe<Properties_Filter>;
  subdomain: InputMaybe<String_Filter_Operators>;
};

export type Websites_Mutated = {
  data: Maybe<Websites>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type AccordionFragment = { heading: string, description: string };

export type CategoryFragment = { name_plural: string, slug: string, poster: { filename_disk: string, description: string }, properties_func: { count: number } };

export type CategoryLinkFragment = { name_plural: string, slug: string };

export type DateFragment = { day: number, month: number, year: number };

export type DirectionFragment = { short_heading: string, slug: string, excerpt: string, poster: { filename_disk: string, description: string }, properties_func: { count: number } };

export type SmallDirectionFragment = { short_heading: string, slug: string, small_poster: { filename_disk: string, description: string }, properties_func: { count: number } };

export type FeatureFragment = { name: string, items: Array<{ name: string, slug: string }> };

export type ImageFragment = { filename_disk: string, description: string };

export type BlogPostFragment = { short_name: string, slug: string, excerpt: string, duration: number, rubric_id: { name: string, slug: string }, poster: { filename_disk: string, description: string }, banner: { filename_disk: string, description: string } };

export type PostFragment = { short_name: string, slug: string, excerpt: string, duration: number, poster: { filename_disk: string, description: string } };

export type AccountPropertyFragment = { id: string, name: string, category: { name_singular: string, service_price: number }, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, location: { full_address: string }, paid_until_func: { year: number, month: number, day: number } };

export type CatalogPropertyFragment = { id: string, name: string, slug: string, average_rating: number, location: { full_address: string }, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, files_func: { count: number }, features: Array<{ property_features_item_id: { icon: string, name: string } }>, category: { name_singular: string } };

export type PropertyFragment = { name: string, slug: string, average_rating: number, poster: { filename_disk: string, description: string }, category: { name_singular: string }, location: { city: string } };

export type RequestFragment = { id: string, comment: string, guests_count: number, website: number, phone: string, name: string, entry_date_func: { day: number, month: number }, exit_date_func: { day: number, month: number }, created_at_func: { day: number, month: number, year: number }, user: { first_name: string, last_name: string, phone: string }, room: { name: string, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, property_id: { name: string, category: { name_singular: string } } } };

export type ReviewFragment = { id: string, rating: number, comment: string, reply: string, author: { first_name: string, last_name: string, avatar: { filename_disk: string, description: string } }, property: { owner: { first_name: string, last_name: string, avatar: { filename_disk: string, description: string } } } };

export type RoomFragment = { id: string, name: string, guests_count: number, rooms_count: number, extra_beds_count: number, area: number, beds: Array<{ count: number, bed: { name: string } }>, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, files_func: { count: number }, features: Array<{ room_features_item_id: { icon: string, name: string, group_id: { name: string } } }> };

export type RubricFragment = { name: string, slug: string };

export type SeoBlockFragment = { description: string };

export type SeoFragment = { title: string, description: string };

export type SliderFragment = { heading: string, slogan: string, description: string };

export type UserFragment = { first_name: string, phone: string, telegram: string, whatsapp: string, max: string, website: string, avatar: { filename_disk: string, description: string }, created_at_func: { year: number } };

export type ViewFragment = { website: number, viewed_at_func: { day: number, month: number, year: number } };

export type CurrentDirectionQueryVariables = Exact<{
  slug: Scalars['String']['input'];
  year: Scalars['GraphQLStringOrFloat']['input'];
  month: Scalars['GraphQLStringOrFloat']['input'];
  offset: Scalars['Int']['input'];
  filter: InputMaybe<Properties_Filter>;
}>;


export type CurrentDirectionQuery = { directions: Array<{ id: string, short_heading: string, heading: string, description: string, banner: { filename_disk: string, description: string }, properties: Array<{ id: string, name: string, slug: string, average_rating: number, prices: Array<{ price: number }>, location: { full_address: string }, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, files_func: { count: number }, features: Array<{ property_features_item_id: { icon: string, name: string } }>, category: { name_singular: string } }>, posts: Array<{ posts_id: { short_name: string, slug: string, excerpt: string, duration: number, poster: { filename_disk: string, description: string } } }>, posts_func: { count: number }, seo_block: { description: string } }>, allProperties: Array<{ id: string }>, property_features: Array<{ name: string, items: Array<{ name: string, slug: string }> }>, reviews: Array<{ id: string, rating: number, comment: string, reply: string, author: { first_name: string, last_name: string, avatar: { filename_disk: string, description: string } }, property: { owner: { first_name: string, last_name: string, avatar: { filename_disk: string, description: string } } } }>, allReviews: Array<{ id: string }>, categories: Array<{ name_plural: string, slug: string, poster: { filename_disk: string, description: string }, properties_func: { count: number } }> };

export type DirectionQueryVariables = Exact<{
  propertyId: Scalars['GraphQLStringOrFloat']['input'];
  directionId: Scalars['ID']['input'];
  year: Scalars['GraphQLStringOrFloat']['input'];
  month: Scalars['GraphQLStringOrFloat']['input'];
  now: Scalars['String']['input'];
}>;


export type DirectionQuery = { directions_by_id: { slug: string, properties: Array<{ name: string, slug: string, average_rating: number, prices: Array<{ price: number }>, poster: { filename_disk: string, description: string }, category: { name_singular: string }, location: { city: string } }>, allProperties: Array<{ id: string }> } };

export type SearchDirectionsQueryVariables = Exact<{
  filter: InputMaybe<Directions_Filter>;
}>;


export type SearchDirectionsQuery = { directions: Array<{ short_heading: string, slug: string }> };

export type BlogPageQueryVariables = Exact<{ [key: string]: never; }>;


export type BlogPageQuery = { rubrics: Array<{ name: string, slug: string }>, posts: Array<{ short_name: string, slug: string, excerpt: string, duration: number, rubric_id: { name: string, slug: string }, poster: { filename_disk: string, description: string }, banner: { filename_disk: string, description: string } }>, allPosts: Array<{ id: string }> };

export type HomePageQueryVariables = Exact<{
  year: Scalars['GraphQLStringOrFloat']['input'];
  month: Scalars['GraphQLStringOrFloat']['input'];
  now: Scalars['String']['input'];
}>;


export type HomePageQuery = { home_page: { featured_directions: Array<{ short_heading: string, slug: string, small_poster: { filename_disk: string, description: string }, properties_func: { count: number } }>, home_directions: { heading: string, slogan: string, description: string, directions: Array<{ directions_id: { short_heading: string, slug: string, excerpt: string, poster: { filename_disk: string, description: string }, properties_func: { count: number } } }>, directions_func: { count: number } }, home_categories: { heading: string, slogan: string, description: string, categories: Array<{ categories_id: { name_plural: string, slug: string, properties: Array<{ name: string, slug: string, average_rating: number, prices: Array<{ price: number }>, poster: { filename_disk: string, description: string }, category: { name_singular: string }, location: { city: string } }>, allProperties: Array<{ id: string }>, poster: { filename_disk: string, description: string }, properties_func: { count: number } } }> }, home_posts: { heading: string, slogan: string, description: string, posts: Array<{ posts_id: { short_name: string, slug: string, excerpt: string, duration: number, poster: { filename_disk: string, description: string } } }>, posts_func: { count: number } } } };

export type CurrentPostQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type CurrentPostQuery = { posts: Array<{ name: string, short_name: string, slug: string, duration: number, content: any, sections: any, created_at_func: { day: number, month: number, year: number }, rubric_id: { slug: string, posts: Array<{ short_name: string, slug: string, excerpt: string, duration: number, rubric_id: { name: string, slug: string }, poster: { filename_disk: string, description: string }, banner: { filename_disk: string, description: string } }>, allPosts: Array<{ id: string }> } }> };

export type CurrentPostNodesQueryVariables = Exact<{
  ids: Array<Scalars['ID']['input']> | Scalars['ID']['input'];
  year: Scalars['GraphQLStringOrFloat']['input'];
  month: Scalars['GraphQLStringOrFloat']['input'];
  now: Scalars['String']['input'];
}>;


export type CurrentPostNodesQuery = { posts_content_nodes: Array<{ id: string, collection: string, item:
      | { alt: string, file: { filename_disk: string, description: string } }
      | { heading: string, slogan: string, description: string, directions: Array<{ directions_id: { short_heading: string, slug: string, excerpt: string, poster: { filename_disk: string, description: string }, properties_func: { count: number } } }>, categories: Array<{ categories_id: { name_plural: string, slug: string, properties: Array<{ name: string, slug: string, average_rating: number, prices: Array<{ price: number }>, poster: { filename_disk: string, description: string }, category: { name_singular: string }, location: { city: string } }>, allProperties: Array<{ id: string }>, poster: { filename_disk: string, description: string }, properties_func: { count: number } } }>, properties: Array<{ properties_id: { name: string, slug: string, average_rating: number, prices: Array<{ price: number }>, poster: { filename_disk: string, description: string }, category: { name_singular: string }, location: { city: string } } }>, allProperties: Array<{ id: string }>, posts: Array<{ posts_id: { short_name: string, slug: string, excerpt: string, duration: number, rubric_id: { name: string, slug: string }, poster: { filename_disk: string, description: string }, banner: { filename_disk: string, description: string } } }>, posts_func: { count: number } }
     }> };

export type PostsQueryVariables = Exact<{
  offset: Scalars['Int']['input'];
  filter: InputMaybe<Posts_Filter>;
}>;


export type PostsQuery = { posts: Array<{ short_name: string, slug: string, excerpt: string, duration: number, rubric_id: { name: string, slug: string }, poster: { filename_disk: string, description: string }, banner: { filename_disk: string, description: string } }>, allPosts: Array<{ id: string }> };

export type PricesQueryVariables = Exact<{
  year: Scalars['GraphQLStringOrFloat']['input'];
  month: Scalars['GraphQLStringOrFloat']['input'];
}>;


export type PricesQuery = { prices: Array<{ id: string }> };

export type CurrentPropertyQueryVariables = Exact<{
  slug: Scalars['String']['input'];
  currentMonth: Scalars['GraphQLStringOrFloat']['input'];
  currentYear: Scalars['GraphQLStringOrFloat']['input'];
  nextYear: Scalars['GraphQLStringOrFloat']['input'];
  now: Scalars['String']['input'];
}>;


export type CurrentPropertyQuery = { properties: Array<{ id: string, name: string, description: string, average_rating: number, accept_children: string, accept_animals: string, accept_smoking: string, prepayment: string, cancellation_policy: string, arrival_func: { hour: number, minute: number }, departure_func: { hour: number, minute: number }, location: { full_address: string, lat: string, lng: string }, banner: { filename_disk: string, description: string }, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, category: { name_singular: string, name_plural: string, slug: string }, direction: { id: string, short_heading: string, slug: string }, owner: { first_name: string, phone: string, telegram: string, whatsapp: string, max: string, website: string, avatar: { filename_disk: string, description: string }, created_at_func: { year: number } }, rooms: Array<{ id: string, name: string, guests_count: number, rooms_count: number, extra_beds_count: number, area: number, prices: Array<{ price: number, month: number, year: number }>, beds: Array<{ count: number, bed: { name: string } }>, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, files_func: { count: number }, features: Array<{ room_features_item_id: { icon: string, name: string, group_id: { name: string } } }> }>, allRooms: Array<{ name: string, prices: Array<{ price: number, month: number, year: number }> }>, rooms_func: { count: number }, features: Array<{ property_features_item_id: { name: string, icon: string, group_id: { name: string } } }>, reviews: Array<{ id: string, rating: number, comment: string, reply: string, author: { first_name: string, last_name: string, avatar: { filename_disk: string, description: string } }, property: { owner: { first_name: string, last_name: string, avatar: { filename_disk: string, description: string } } } }>, faq: Array<{ heading: string, description: string }>, updated_at_func: { day: number, month: number, year: number } }>, reviews_aggregated: Array<{ count: { rating: number } }>, categories: Array<{ name_plural: string, slug: string }> };

export type PropertiesQueryVariables = Exact<{
  year: Scalars['GraphQLStringOrFloat']['input'];
  month: Scalars['GraphQLStringOrFloat']['input'];
  offset: Scalars['Int']['input'];
  filter: Properties_Filter;
}>;


export type PropertiesQuery = { properties: Array<{ id: string, name: string, slug: string, average_rating: number, prices: Array<{ price: number }>, location: { full_address: string }, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, files_func: { count: number }, features: Array<{ property_features_item_id: { icon: string, name: string } }>, category: { name_singular: string } }>, allProperties: Array<{ id: string }>, prices: Array<{ id: string }> };

export type RequestsQueryVariables = Exact<{
  propertyId: Scalars['GraphQLStringOrFloat']['input'];
  offset: Scalars['Int']['input'];
}>;


export type RequestsQuery = { requests: Array<{ id: string, comment: string, guests_count: number, website: number, phone: string, name: string, entry_date_func: { day: number, month: number }, exit_date_func: { day: number, month: number }, created_at_func: { day: number, month: number, year: number }, user: { first_name: string, last_name: string, phone: string }, room: { name: string, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, property_id: { name: string, category: { name_singular: string } } } }> };

export type ReviewsQueryVariables = Exact<{
  propertyId: Scalars['GraphQLStringOrFloat']['input'];
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type ReviewsQuery = { reviews: Array<{ id: string, rating: number, comment: string, reply: string, author: { first_name: string, last_name: string, avatar: { filename_disk: string, description: string } }, property: { owner: { first_name: string, last_name: string, avatar: { filename_disk: string, description: string } } } }> };

export type RoomsQueryVariables = Exact<{
  propertyId: Scalars['GraphQLStringOrFloat']['input'];
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
  year: Scalars['GraphQLStringOrFloat']['input'];
}>;


export type RoomsQuery = { rooms: Array<{ id: string, name: string, guests_count: number, rooms_count: number, extra_beds_count: number, area: number, prices: Array<{ price: number, month: number, year: number }>, beds: Array<{ count: number, bed: { name: string } }>, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, files_func: { count: number }, features: Array<{ room_features_item_id: { icon: string, name: string, group_id: { name: string } } }> }> };

export type CurrentRubricQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type CurrentRubricQuery = { rubrics: Array<{ name: string, slug: string }>, rubric: Array<{ name: string, slug: string, posts: Array<{ short_name: string, slug: string, excerpt: string, duration: number, rubric_id: { name: string, slug: string }, poster: { filename_disk: string, description: string }, banner: { filename_disk: string, description: string } }>, allPosts: Array<{ id: string }> }> };

export type BlogPageSeoQueryVariables = Exact<{ [key: string]: never; }>;


export type BlogPageSeoQuery = { blog_page: { seo: { title: string, description: string } } };

export type CurrentDirectionSeoQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type CurrentDirectionSeoQuery = { directions: Array<{ seo: { title: string, description: string } }> };

export type CurrentPostSeoQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type CurrentPostSeoQuery = { posts: Array<{ seo: { title: string, description: string } }> };

export type CurrentPropertySeoQueryVariables = Exact<{
  slug: Scalars['String']['input'];
  now: Scalars['String']['input'];
}>;


export type CurrentPropertySeoQuery = { properties: Array<{ seo: { title: string, description: string } }> };

export type CurrentRubricSeoQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type CurrentRubricSeoQuery = { rubrics: Array<{ seo: { title: string, description: string } }> };

export type HomePageSeoQueryVariables = Exact<{ [key: string]: never; }>;


export type HomePageSeoQuery = { home_page: { seo: { title: string, description: string } } };

export type FavoritePropertiesQueryVariables = Exact<{
  ids: Array<Scalars['GraphQLStringOrFloat']['input']> | Scalars['GraphQLStringOrFloat']['input'];
  year: Scalars['GraphQLStringOrFloat']['input'];
  month: Scalars['GraphQLStringOrFloat']['input'];
  now: Scalars['String']['input'];
}>;


export type FavoritePropertiesQuery = { properties: Array<{ name: string, slug: string, average_rating: number, prices: Array<{ price: number }>, poster: { filename_disk: string, description: string }, category: { name_singular: string }, location: { city: string } }> };

export type AccountDashboardQueryVariables = Exact<{
  filter: Properties_Filter;
  userEmail: Scalars['String']['input'];
  year: Scalars['GraphQLStringOrFloat']['input'];
  month: Scalars['GraphQLStringOrFloat']['input'];
  day: Scalars['GraphQLStringOrFloat']['input'];
}>;


export type AccountDashboardQuery = { dashboard: Array<{ id: string, name: string, created_at_func: { year: number, month: number, day: number }, poster: { filename_disk: string, description: string }, category: { name_singular: string }, location: { full_address: string }, requests: Array<{ id: string, comment: string, guests_count: number, website: number, phone: string, name: string, entry_date_func: { day: number, month: number }, exit_date_func: { day: number, month: number }, created_at_func: { day: number, month: number, year: number }, user: { first_name: string, last_name: string, phone: string }, room: { name: string, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, property_id: { name: string, category: { name_singular: string } } } }>, allRequests: Array<{ id: string }>, reviews: Array<{ id: string, rating: number, comment: string, reply: string, author: { first_name: string, last_name: string, avatar: { filename_disk: string, description: string } }, property: { owner: { first_name: string, last_name: string, avatar: { filename_disk: string, description: string } } } }>, allReviews: Array<{ id: string }>, views: Array<{ website: number, viewed_at_func: { day: number, month: number, year: number } }>, views_func: { count: number } }>, properties: Array<{ id: string, name: string, category: { name_singular: string } }> };

export type AccountPaymentQueryVariables = Exact<{
  userEmail: Scalars['String']['input'];
  offset: Scalars['Int']['input'];
}>;


export type AccountPaymentQuery = { properties: Array<{ id: string, name: string, category: { name_singular: string, service_price: number }, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, location: { full_address: string }, paid_until_func: { year: number, month: number, day: number } }>, allProperties: Array<{ id: string }> };

export type AccountPricesQueryVariables = Exact<{
  filter: Properties_Filter;
  userEmail: Scalars['String']['input'];
  year: Scalars['GraphQLStringOrFloat']['input'];
  currentMonth: Scalars['GraphQLStringOrFloat']['input'];
}>;


export type AccountPricesQuery = { dashboard: Array<{ id: string, rooms: Array<{ id: string, name: string, prices: Array<{ price: number, month: number, year: number }> }> }>, properties: Array<{ id: string, name: string, category: { name_singular: string } }> };

export type AccountRequestsQueryVariables = Exact<{
  userPhone: Scalars['String']['input'];
  status: Scalars['String']['input'];
  offset: Scalars['Int']['input'];
}>;


export type AccountRequestsQuery = { requests: Array<{ id: string, comment: string, guests_count: number, website: number, phone: string, name: string, entry_date_func: { day: number, month: number }, exit_date_func: { day: number, month: number }, created_at_func: { day: number, month: number, year: number }, user: { first_name: string, last_name: string, phone: string }, room: { name: string, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, property_id: { name: string, category: { name_singular: string } } } }>, allRequests: Array<{ id: string }> };

export type AccountReviewsQueryVariables = Exact<{
  filter: Properties_Filter;
  userEmail: Scalars['String']['input'];
  offset: Scalars['Int']['input'];
}>;


export type AccountReviewsQuery = { dashboard: Array<{ id: string, reviews: Array<{ id: string, rating: number, comment: string, reply: string, author: { first_name: string, last_name: string, avatar: { filename_disk: string, description: string } }, property: { owner: { first_name: string, last_name: string, avatar: { filename_disk: string, description: string } } } }>, allReviews: Array<{ id: string }> }>, properties: Array<{ id: string, name: string, category: { name_singular: string } }> };

export type ViewsQueryVariables = Exact<{
  filter: Views_Filter;
}>;


export type ViewsQuery = { views: Array<{ website: number, viewed_at_func: { day: number, month: number, year: number } }> };

export const AccordionFragmentDoc = gql`
    fragment Accordion on accordions {
  heading
  description
}
    `;
export const CategoryLinkFragmentDoc = gql`
    fragment CategoryLink on categories {
  name_plural
  slug
}
    `;
export const ImageFragmentDoc = gql`
    fragment Image on directus_files {
  filename_disk
  description
}
    `;
export const CategoryFragmentDoc = gql`
    fragment Category on categories {
  ...CategoryLink
  poster {
    ...Image
  }
  properties_func {
    count
  }
}
    ${CategoryLinkFragmentDoc}
${ImageFragmentDoc}`;
export const DirectionFragmentDoc = gql`
    fragment Direction on directions {
  short_heading
  slug
  excerpt
  poster {
    ...Image
  }
  properties_func {
    count
  }
}
    ${ImageFragmentDoc}`;
export const SmallDirectionFragmentDoc = gql`
    fragment SmallDirection on directions {
  short_heading
  slug
  small_poster {
    ...Image
  }
  properties_func {
    count
  }
}
    ${ImageFragmentDoc}`;
export const FeatureFragmentDoc = gql`
    fragment Feature on property_features {
  name
  items {
    name
    slug
  }
}
    `;
export const BlogPostFragmentDoc = gql`
    fragment BlogPost on posts {
  short_name
  slug
  excerpt
  duration
  rubric_id {
    name
    slug
  }
  poster {
    ...Image
  }
  banner {
    ...Image
  }
}
    ${ImageFragmentDoc}`;
export const PostFragmentDoc = gql`
    fragment Post on posts {
  short_name
  slug
  excerpt
  duration
  poster {
    ...Image
  }
}
    ${ImageFragmentDoc}`;
export const AccountPropertyFragmentDoc = gql`
    fragment AccountProperty on properties {
  id
  name
  category {
    name_singular
    service_price
  }
  files(limit: 1) {
    directus_files_id {
      ...Image
    }
  }
  location {
    full_address
  }
  paid_until_func {
    year
    month
    day
  }
}
    ${ImageFragmentDoc}`;
export const CatalogPropertyFragmentDoc = gql`
    fragment CatalogProperty on properties {
  id
  name
  slug
  average_rating
  location {
    full_address
  }
  files(limit: 5) {
    directus_files_id {
      ...Image
    }
  }
  files_func {
    count
  }
  features(limit: 4) {
    property_features_item_id {
      icon
      name
    }
  }
  category {
    name_singular
  }
}
    ${ImageFragmentDoc}`;
export const PropertyFragmentDoc = gql`
    fragment Property on properties {
  name
  slug
  average_rating
  poster {
    ...Image
  }
  category {
    name_singular
  }
  location {
    city
  }
}
    ${ImageFragmentDoc}`;
export const DateFragmentDoc = gql`
    fragment Date on datetime_functions {
  day
  month
  year
}
    `;
export const RequestFragmentDoc = gql`
    fragment Request on requests {
  id
  comment
  guests_count
  entry_date_func {
    day
    month
  }
  exit_date_func {
    day
    month
  }
  created_at_func {
    ...Date
  }
  website
  phone
  name
  user {
    first_name
    last_name
    phone
  }
  room {
    name
    files(limit: 1) {
      directus_files_id {
        ...Image
      }
    }
    property_id {
      name
      category {
        name_singular
      }
    }
  }
}
    ${DateFragmentDoc}
${ImageFragmentDoc}`;
export const ReviewFragmentDoc = gql`
    fragment Review on reviews {
  id
  rating
  comment
  reply
  author {
    first_name
    last_name
    avatar {
      ...Image
    }
  }
  property {
    owner {
      first_name
      last_name
      avatar {
        ...Image
      }
    }
  }
}
    ${ImageFragmentDoc}`;
export const RoomFragmentDoc = gql`
    fragment Room on rooms {
  id
  name
  guests_count
  rooms_count
  extra_beds_count
  area
  beds {
    bed {
      name
    }
    count
  }
  files(limit: 1) {
    directus_files_id {
      ...Image
    }
  }
  files_func {
    count
  }
  features {
    room_features_item_id {
      icon
      name
      group_id {
        name
      }
    }
  }
}
    ${ImageFragmentDoc}`;
export const RubricFragmentDoc = gql`
    fragment Rubric on rubrics {
  name
  slug
}
    `;
export const SeoBlockFragmentDoc = gql`
    fragment SeoBlock on seo_blocks {
  description
}
    `;
export const SeoFragmentDoc = gql`
    fragment Seo on seo {
  title
  description
}
    `;
export const SliderFragmentDoc = gql`
    fragment Slider on sliders {
  heading
  slogan
  description
}
    `;
export const UserFragmentDoc = gql`
    fragment User on users {
  first_name
  phone
  telegram
  whatsapp
  max
  website
  avatar {
    ...Image
  }
  created_at_func {
    year
  }
}
    ${ImageFragmentDoc}`;
export const ViewFragmentDoc = gql`
    fragment View on views {
  website
  viewed_at_func {
    day
    month
    year
  }
}
    `;
export const CurrentDirectionDocument = gql`
    query CurrentDirection($slug: String!, $year: GraphQLStringOrFloat!, $month: GraphQLStringOrFloat!, $offset: Int!, $filter: properties_filter) {
  directions(filter: {slug: {_eq: $slug}}) {
    id
    short_heading
    heading
    description
    banner {
      ...Image
    }
    properties(filter: $filter, limit: 20, offset: $offset, sort: "created_at") {
      ...CatalogProperty
      prices(
        filter: {year: {_eq: $year}, month: {_eq: $month}}
        sort: "price"
        limit: 1
      ) {
        price
      }
    }
    posts(limit: 10) {
      posts_id {
        ...Post
      }
    }
    posts_func {
      count
    }
    seo_block {
      ...SeoBlock
    }
  }
  allProperties: properties(filter: $filter) {
    id
  }
  property_features {
    ...Feature
  }
  reviews(
    filter: {property: {direction: {slug: {_eq: $slug}}}, status: {_eq: "published"}}
    limit: 10
  ) {
    ...Review
  }
  allReviews: reviews(
    filter: {property: {direction: {slug: {_eq: $slug}}}, status: {_eq: "published"}}
  ) {
    id
  }
  categories(limit: 5) {
    ...Category
  }
}
    ${ImageFragmentDoc}
${CatalogPropertyFragmentDoc}
${PostFragmentDoc}
${SeoBlockFragmentDoc}
${FeatureFragmentDoc}
${ReviewFragmentDoc}
${CategoryFragmentDoc}`;

/**
 * __useCurrentDirectionQuery__
 *
 * To run a query within a React component, call `useCurrentDirectionQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentDirectionQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentDirectionQuery({
 *   variables: {
 *      slug: // value for 'slug'
 *      year: // value for 'year'
 *      month: // value for 'month'
 *      offset: // value for 'offset'
 *      filter: // value for 'filter'
 *   },
 * });
 */
export function useCurrentDirectionQuery(baseOptions: Apollo.QueryHookOptions<CurrentDirectionQuery, CurrentDirectionQueryVariables> & ({ variables: CurrentDirectionQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CurrentDirectionQuery, CurrentDirectionQueryVariables>(CurrentDirectionDocument, options);
      }
export function useCurrentDirectionLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CurrentDirectionQuery, CurrentDirectionQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CurrentDirectionQuery, CurrentDirectionQueryVariables>(CurrentDirectionDocument, options);
        }
export function useCurrentDirectionSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentDirectionQuery, CurrentDirectionQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CurrentDirectionQuery, CurrentDirectionQueryVariables>(CurrentDirectionDocument, options);
        }
export type CurrentDirectionQueryHookResult = ReturnType<typeof useCurrentDirectionQuery>;
export type CurrentDirectionLazyQueryHookResult = ReturnType<typeof useCurrentDirectionLazyQuery>;
export type CurrentDirectionSuspenseQueryHookResult = ReturnType<typeof useCurrentDirectionSuspenseQuery>;
export type CurrentDirectionQueryResult = Apollo.QueryResult<CurrentDirectionQuery, CurrentDirectionQueryVariables>;
export const DirectionDocument = gql`
    query Direction($propertyId: GraphQLStringOrFloat!, $directionId: ID!, $year: GraphQLStringOrFloat!, $month: GraphQLStringOrFloat!, $now: String!) {
  directions_by_id(id: $directionId) {
    slug
    properties(
      limit: 20
      filter: {id: {_neq: $propertyId}, paid_until: {_gte: $now}}
      sort: "created_at"
    ) {
      ...Property
      prices(
        filter: {year: {_eq: $year}, month: {_eq: $month}}
        sort: "price"
        limit: 1
      ) {
        price
      }
    }
    allProperties: properties(
      filter: {id: {_neq: $propertyId}, paid_until: {_gte: $now}}
    ) {
      id
    }
  }
}
    ${PropertyFragmentDoc}`;

/**
 * __useDirectionQuery__
 *
 * To run a query within a React component, call `useDirectionQuery` and pass it any options that fit your needs.
 * When your component renders, `useDirectionQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDirectionQuery({
 *   variables: {
 *      propertyId: // value for 'propertyId'
 *      directionId: // value for 'directionId'
 *      year: // value for 'year'
 *      month: // value for 'month'
 *      now: // value for 'now'
 *   },
 * });
 */
export function useDirectionQuery(baseOptions: Apollo.QueryHookOptions<DirectionQuery, DirectionQueryVariables> & ({ variables: DirectionQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<DirectionQuery, DirectionQueryVariables>(DirectionDocument, options);
      }
export function useDirectionLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<DirectionQuery, DirectionQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<DirectionQuery, DirectionQueryVariables>(DirectionDocument, options);
        }
export function useDirectionSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<DirectionQuery, DirectionQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<DirectionQuery, DirectionQueryVariables>(DirectionDocument, options);
        }
export type DirectionQueryHookResult = ReturnType<typeof useDirectionQuery>;
export type DirectionLazyQueryHookResult = ReturnType<typeof useDirectionLazyQuery>;
export type DirectionSuspenseQueryHookResult = ReturnType<typeof useDirectionSuspenseQuery>;
export type DirectionQueryResult = Apollo.QueryResult<DirectionQuery, DirectionQueryVariables>;
export const SearchDirectionsDocument = gql`
    query SearchDirections($filter: directions_filter) {
  directions(filter: $filter, limit: 10, sort: "created_at") {
    short_heading
    slug
  }
}
    `;

/**
 * __useSearchDirectionsQuery__
 *
 * To run a query within a React component, call `useSearchDirectionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useSearchDirectionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSearchDirectionsQuery({
 *   variables: {
 *      filter: // value for 'filter'
 *   },
 * });
 */
export function useSearchDirectionsQuery(baseOptions?: Apollo.QueryHookOptions<SearchDirectionsQuery, SearchDirectionsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<SearchDirectionsQuery, SearchDirectionsQueryVariables>(SearchDirectionsDocument, options);
      }
export function useSearchDirectionsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<SearchDirectionsQuery, SearchDirectionsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<SearchDirectionsQuery, SearchDirectionsQueryVariables>(SearchDirectionsDocument, options);
        }
export function useSearchDirectionsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<SearchDirectionsQuery, SearchDirectionsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<SearchDirectionsQuery, SearchDirectionsQueryVariables>(SearchDirectionsDocument, options);
        }
export type SearchDirectionsQueryHookResult = ReturnType<typeof useSearchDirectionsQuery>;
export type SearchDirectionsLazyQueryHookResult = ReturnType<typeof useSearchDirectionsLazyQuery>;
export type SearchDirectionsSuspenseQueryHookResult = ReturnType<typeof useSearchDirectionsSuspenseQuery>;
export type SearchDirectionsQueryResult = Apollo.QueryResult<SearchDirectionsQuery, SearchDirectionsQueryVariables>;
export const BlogPageDocument = gql`
    query BlogPage {
  rubrics {
    ...Rubric
  }
  posts(limit: 10, sort: "created_at") {
    ...BlogPost
  }
  allPosts: posts {
    id
  }
}
    ${RubricFragmentDoc}
${BlogPostFragmentDoc}`;

/**
 * __useBlogPageQuery__
 *
 * To run a query within a React component, call `useBlogPageQuery` and pass it any options that fit your needs.
 * When your component renders, `useBlogPageQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBlogPageQuery({
 *   variables: {
 *   },
 * });
 */
export function useBlogPageQuery(baseOptions?: Apollo.QueryHookOptions<BlogPageQuery, BlogPageQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<BlogPageQuery, BlogPageQueryVariables>(BlogPageDocument, options);
      }
export function useBlogPageLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<BlogPageQuery, BlogPageQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<BlogPageQuery, BlogPageQueryVariables>(BlogPageDocument, options);
        }
export function useBlogPageSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<BlogPageQuery, BlogPageQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<BlogPageQuery, BlogPageQueryVariables>(BlogPageDocument, options);
        }
export type BlogPageQueryHookResult = ReturnType<typeof useBlogPageQuery>;
export type BlogPageLazyQueryHookResult = ReturnType<typeof useBlogPageLazyQuery>;
export type BlogPageSuspenseQueryHookResult = ReturnType<typeof useBlogPageSuspenseQuery>;
export type BlogPageQueryResult = Apollo.QueryResult<BlogPageQuery, BlogPageQueryVariables>;
export const HomePageDocument = gql`
    query HomePage($year: GraphQLStringOrFloat!, $month: GraphQLStringOrFloat!, $now: String!) {
  home_page {
    featured_directions {
      ...SmallDirection
    }
    home_directions {
      ...Slider
      directions {
        directions_id {
          ...Direction
        }
      }
      directions_func {
        count
      }
    }
    home_categories {
      ...Slider
      categories {
        categories_id {
          ...Category
          properties(filter: {paid_until: {_gte: $now}}) {
            ...Property
            prices(
              filter: {year: {_eq: $year}, month: {_eq: $month}}
              sort: "price"
              limit: 1
            ) {
              price
            }
          }
          allProperties: properties(filter: {paid_until: {_gte: $now}}) {
            id
          }
        }
      }
    }
    home_posts {
      ...Slider
      posts {
        posts_id {
          ...Post
        }
      }
      posts_func {
        count
      }
    }
  }
}
    ${SmallDirectionFragmentDoc}
${SliderFragmentDoc}
${DirectionFragmentDoc}
${CategoryFragmentDoc}
${PropertyFragmentDoc}
${PostFragmentDoc}`;

/**
 * __useHomePageQuery__
 *
 * To run a query within a React component, call `useHomePageQuery` and pass it any options that fit your needs.
 * When your component renders, `useHomePageQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useHomePageQuery({
 *   variables: {
 *      year: // value for 'year'
 *      month: // value for 'month'
 *      now: // value for 'now'
 *   },
 * });
 */
export function useHomePageQuery(baseOptions: Apollo.QueryHookOptions<HomePageQuery, HomePageQueryVariables> & ({ variables: HomePageQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<HomePageQuery, HomePageQueryVariables>(HomePageDocument, options);
      }
export function useHomePageLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<HomePageQuery, HomePageQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<HomePageQuery, HomePageQueryVariables>(HomePageDocument, options);
        }
export function useHomePageSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<HomePageQuery, HomePageQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<HomePageQuery, HomePageQueryVariables>(HomePageDocument, options);
        }
export type HomePageQueryHookResult = ReturnType<typeof useHomePageQuery>;
export type HomePageLazyQueryHookResult = ReturnType<typeof useHomePageLazyQuery>;
export type HomePageSuspenseQueryHookResult = ReturnType<typeof useHomePageSuspenseQuery>;
export type HomePageQueryResult = Apollo.QueryResult<HomePageQuery, HomePageQueryVariables>;
export const CurrentPostDocument = gql`
    query CurrentPost($slug: String!) {
  posts(filter: {slug: {_eq: $slug}}) {
    created_at_func {
      day
      month
      year
    }
    name
    short_name
    slug
    duration
    content
    sections
    rubric_id {
      slug
      posts(limit: 20, filter: {slug: {_neq: $slug}}, sort: "created_at") {
        ...BlogPost
      }
      allPosts: posts(filter: {slug: {_neq: $slug}}) {
        id
      }
    }
  }
}
    ${BlogPostFragmentDoc}`;

/**
 * __useCurrentPostQuery__
 *
 * To run a query within a React component, call `useCurrentPostQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentPostQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentPostQuery({
 *   variables: {
 *      slug: // value for 'slug'
 *   },
 * });
 */
export function useCurrentPostQuery(baseOptions: Apollo.QueryHookOptions<CurrentPostQuery, CurrentPostQueryVariables> & ({ variables: CurrentPostQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CurrentPostQuery, CurrentPostQueryVariables>(CurrentPostDocument, options);
      }
export function useCurrentPostLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CurrentPostQuery, CurrentPostQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CurrentPostQuery, CurrentPostQueryVariables>(CurrentPostDocument, options);
        }
export function useCurrentPostSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentPostQuery, CurrentPostQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CurrentPostQuery, CurrentPostQueryVariables>(CurrentPostDocument, options);
        }
export type CurrentPostQueryHookResult = ReturnType<typeof useCurrentPostQuery>;
export type CurrentPostLazyQueryHookResult = ReturnType<typeof useCurrentPostLazyQuery>;
export type CurrentPostSuspenseQueryHookResult = ReturnType<typeof useCurrentPostSuspenseQuery>;
export type CurrentPostQueryResult = Apollo.QueryResult<CurrentPostQuery, CurrentPostQueryVariables>;
export const CurrentPostNodesDocument = gql`
    query CurrentPostNodes($ids: [ID!]!, $year: GraphQLStringOrFloat!, $month: GraphQLStringOrFloat!, $now: String!) {
  posts_content_nodes(filter: {id: {_in: $ids}}) {
    id
    collection
    item {
      ... on sliders {
        ...Slider
        directions {
          directions_id {
            ...Direction
          }
        }
        categories {
          categories_id {
            ...Category
            properties(filter: {paid_until: {_gte: $now}}) {
              ...Property
              prices(
                filter: {year: {_eq: $year}, month: {_eq: $month}}
                sort: "price"
                limit: 1
              ) {
                price
              }
            }
            allProperties: properties(filter: {paid_until: {_gte: $now}}) {
              id
            }
          }
        }
        properties(filter: {properties_id: {paid_until: {_gte: $now}}}) {
          properties_id {
            ...Property
            prices(
              filter: {year: {_eq: $year}, month: {_eq: $month}}
              sort: "price"
              limit: 1
            ) {
              price
            }
          }
        }
        allProperties: properties(filter: {properties_id: {paid_until: {_gte: $now}}}) {
          id
        }
        posts {
          posts_id {
            ...BlogPost
          }
        }
        posts_func {
          count
        }
      }
      ... on post_image {
        file {
          ...Image
        }
        alt
      }
    }
  }
}
    ${SliderFragmentDoc}
${DirectionFragmentDoc}
${CategoryFragmentDoc}
${PropertyFragmentDoc}
${BlogPostFragmentDoc}
${ImageFragmentDoc}`;

/**
 * __useCurrentPostNodesQuery__
 *
 * To run a query within a React component, call `useCurrentPostNodesQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentPostNodesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentPostNodesQuery({
 *   variables: {
 *      ids: // value for 'ids'
 *      year: // value for 'year'
 *      month: // value for 'month'
 *      now: // value for 'now'
 *   },
 * });
 */
export function useCurrentPostNodesQuery(baseOptions: Apollo.QueryHookOptions<CurrentPostNodesQuery, CurrentPostNodesQueryVariables> & ({ variables: CurrentPostNodesQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CurrentPostNodesQuery, CurrentPostNodesQueryVariables>(CurrentPostNodesDocument, options);
      }
export function useCurrentPostNodesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CurrentPostNodesQuery, CurrentPostNodesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CurrentPostNodesQuery, CurrentPostNodesQueryVariables>(CurrentPostNodesDocument, options);
        }
export function useCurrentPostNodesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentPostNodesQuery, CurrentPostNodesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CurrentPostNodesQuery, CurrentPostNodesQueryVariables>(CurrentPostNodesDocument, options);
        }
export type CurrentPostNodesQueryHookResult = ReturnType<typeof useCurrentPostNodesQuery>;
export type CurrentPostNodesLazyQueryHookResult = ReturnType<typeof useCurrentPostNodesLazyQuery>;
export type CurrentPostNodesSuspenseQueryHookResult = ReturnType<typeof useCurrentPostNodesSuspenseQuery>;
export type CurrentPostNodesQueryResult = Apollo.QueryResult<CurrentPostNodesQuery, CurrentPostNodesQueryVariables>;
export const PostsDocument = gql`
    query Posts($offset: Int!, $filter: posts_filter) {
  posts(filter: $filter, limit: 10, offset: $offset, sort: "created_at") {
    ...BlogPost
  }
  allPosts: posts(filter: $filter) {
    id
  }
}
    ${BlogPostFragmentDoc}`;

/**
 * __usePostsQuery__
 *
 * To run a query within a React component, call `usePostsQuery` and pass it any options that fit your needs.
 * When your component renders, `usePostsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePostsQuery({
 *   variables: {
 *      offset: // value for 'offset'
 *      filter: // value for 'filter'
 *   },
 * });
 */
export function usePostsQuery(baseOptions: Apollo.QueryHookOptions<PostsQuery, PostsQueryVariables> & ({ variables: PostsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<PostsQuery, PostsQueryVariables>(PostsDocument, options);
      }
export function usePostsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<PostsQuery, PostsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<PostsQuery, PostsQueryVariables>(PostsDocument, options);
        }
export function usePostsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<PostsQuery, PostsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<PostsQuery, PostsQueryVariables>(PostsDocument, options);
        }
export type PostsQueryHookResult = ReturnType<typeof usePostsQuery>;
export type PostsLazyQueryHookResult = ReturnType<typeof usePostsLazyQuery>;
export type PostsSuspenseQueryHookResult = ReturnType<typeof usePostsSuspenseQuery>;
export type PostsQueryResult = Apollo.QueryResult<PostsQuery, PostsQueryVariables>;
export const PricesDocument = gql`
    query Prices($year: GraphQLStringOrFloat!, $month: GraphQLStringOrFloat!) {
  prices(
    filter: {year: {_eq: $year}, month: {_eq: $month}}
    sort: "price"
    limit: 1
  ) {
    id
  }
}
    `;

/**
 * __usePricesQuery__
 *
 * To run a query within a React component, call `usePricesQuery` and pass it any options that fit your needs.
 * When your component renders, `usePricesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePricesQuery({
 *   variables: {
 *      year: // value for 'year'
 *      month: // value for 'month'
 *   },
 * });
 */
export function usePricesQuery(baseOptions: Apollo.QueryHookOptions<PricesQuery, PricesQueryVariables> & ({ variables: PricesQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<PricesQuery, PricesQueryVariables>(PricesDocument, options);
      }
export function usePricesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<PricesQuery, PricesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<PricesQuery, PricesQueryVariables>(PricesDocument, options);
        }
export function usePricesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<PricesQuery, PricesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<PricesQuery, PricesQueryVariables>(PricesDocument, options);
        }
export type PricesQueryHookResult = ReturnType<typeof usePricesQuery>;
export type PricesLazyQueryHookResult = ReturnType<typeof usePricesLazyQuery>;
export type PricesSuspenseQueryHookResult = ReturnType<typeof usePricesSuspenseQuery>;
export type PricesQueryResult = Apollo.QueryResult<PricesQuery, PricesQueryVariables>;
export const CurrentPropertyDocument = gql`
    query CurrentProperty($slug: String!, $currentMonth: GraphQLStringOrFloat!, $currentYear: GraphQLStringOrFloat!, $nextYear: GraphQLStringOrFloat!, $now: String!) {
  properties(filter: {slug: {_eq: $slug}, paid_until: {_gte: $now}}) {
    id
    name
    description
    average_rating
    arrival_func {
      hour
      minute
    }
    departure_func {
      hour
      minute
    }
    accept_children
    accept_animals
    accept_smoking
    prepayment
    cancellation_policy
    location {
      full_address
      lat
      lng
    }
    banner {
      ...Image
    }
    files {
      directus_files_id {
        ...Image
      }
    }
    category {
      name_singular
      name_plural
      slug
    }
    direction {
      id
      short_heading
      slug
    }
    owner {
      ...User
    }
    rooms(limit: 10, offset: 0) {
      ...Room
      prices(filter: {year: {_gte: $currentYear}}, sort: "month") {
        price
        month
        year
      }
    }
    allRooms: rooms {
      name
      prices(
        filter: {_or: [{year: {_eq: $currentYear}, month: {_gte: $currentMonth}}, {year: {_eq: $nextYear}}]}
        sort: ["year", "month"]
      ) {
        price
        month
        year
      }
    }
    rooms_func {
      count
    }
    features {
      property_features_item_id {
        name
        icon
        group_id {
          name
        }
      }
    }
    reviews(filter: {status: {_eq: "published"}}, limit: 5, offset: 0) {
      ...Review
    }
    faq {
      ...Accordion
    }
    updated_at_func {
      ...Date
    }
  }
  reviews_aggregated(filter: {status: {_eq: "published"}}, limit: 1) {
    count {
      rating
    }
  }
  categories {
    name_plural
    slug
  }
}
    ${ImageFragmentDoc}
${UserFragmentDoc}
${RoomFragmentDoc}
${ReviewFragmentDoc}
${AccordionFragmentDoc}
${DateFragmentDoc}`;

/**
 * __useCurrentPropertyQuery__
 *
 * To run a query within a React component, call `useCurrentPropertyQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentPropertyQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentPropertyQuery({
 *   variables: {
 *      slug: // value for 'slug'
 *      currentMonth: // value for 'currentMonth'
 *      currentYear: // value for 'currentYear'
 *      nextYear: // value for 'nextYear'
 *      now: // value for 'now'
 *   },
 * });
 */
export function useCurrentPropertyQuery(baseOptions: Apollo.QueryHookOptions<CurrentPropertyQuery, CurrentPropertyQueryVariables> & ({ variables: CurrentPropertyQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CurrentPropertyQuery, CurrentPropertyQueryVariables>(CurrentPropertyDocument, options);
      }
export function useCurrentPropertyLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CurrentPropertyQuery, CurrentPropertyQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CurrentPropertyQuery, CurrentPropertyQueryVariables>(CurrentPropertyDocument, options);
        }
export function useCurrentPropertySuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentPropertyQuery, CurrentPropertyQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CurrentPropertyQuery, CurrentPropertyQueryVariables>(CurrentPropertyDocument, options);
        }
export type CurrentPropertyQueryHookResult = ReturnType<typeof useCurrentPropertyQuery>;
export type CurrentPropertyLazyQueryHookResult = ReturnType<typeof useCurrentPropertyLazyQuery>;
export type CurrentPropertySuspenseQueryHookResult = ReturnType<typeof useCurrentPropertySuspenseQuery>;
export type CurrentPropertyQueryResult = Apollo.QueryResult<CurrentPropertyQuery, CurrentPropertyQueryVariables>;
export const PropertiesDocument = gql`
    query Properties($year: GraphQLStringOrFloat!, $month: GraphQLStringOrFloat!, $offset: Int!, $filter: properties_filter!) {
  properties(filter: $filter, limit: 20, offset: $offset, sort: "created_at") {
    ...CatalogProperty
    prices(
      filter: {year: {_eq: $year}, month: {_eq: $month}}
      sort: "price"
      limit: 1
    ) {
      price
    }
  }
  allProperties: properties(filter: $filter) {
    id
  }
  prices(
    filter: {year: {_eq: $year}, month: {_eq: $month}}
    sort: "price"
    limit: 1
  ) {
    id
  }
}
    ${CatalogPropertyFragmentDoc}`;

/**
 * __usePropertiesQuery__
 *
 * To run a query within a React component, call `usePropertiesQuery` and pass it any options that fit your needs.
 * When your component renders, `usePropertiesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePropertiesQuery({
 *   variables: {
 *      year: // value for 'year'
 *      month: // value for 'month'
 *      offset: // value for 'offset'
 *      filter: // value for 'filter'
 *   },
 * });
 */
export function usePropertiesQuery(baseOptions: Apollo.QueryHookOptions<PropertiesQuery, PropertiesQueryVariables> & ({ variables: PropertiesQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<PropertiesQuery, PropertiesQueryVariables>(PropertiesDocument, options);
      }
export function usePropertiesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<PropertiesQuery, PropertiesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<PropertiesQuery, PropertiesQueryVariables>(PropertiesDocument, options);
        }
export function usePropertiesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<PropertiesQuery, PropertiesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<PropertiesQuery, PropertiesQueryVariables>(PropertiesDocument, options);
        }
export type PropertiesQueryHookResult = ReturnType<typeof usePropertiesQuery>;
export type PropertiesLazyQueryHookResult = ReturnType<typeof usePropertiesLazyQuery>;
export type PropertiesSuspenseQueryHookResult = ReturnType<typeof usePropertiesSuspenseQuery>;
export type PropertiesQueryResult = Apollo.QueryResult<PropertiesQuery, PropertiesQueryVariables>;
export const RequestsDocument = gql`
    query Requests($propertyId: GraphQLStringOrFloat!, $offset: Int!) {
  requests(
    filter: {property: {id: {_eq: $propertyId}}}
    limit: 10
    offset: $offset
  ) {
    ...Request
  }
}
    ${RequestFragmentDoc}`;

/**
 * __useRequestsQuery__
 *
 * To run a query within a React component, call `useRequestsQuery` and pass it any options that fit your needs.
 * When your component renders, `useRequestsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useRequestsQuery({
 *   variables: {
 *      propertyId: // value for 'propertyId'
 *      offset: // value for 'offset'
 *   },
 * });
 */
export function useRequestsQuery(baseOptions: Apollo.QueryHookOptions<RequestsQuery, RequestsQueryVariables> & ({ variables: RequestsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<RequestsQuery, RequestsQueryVariables>(RequestsDocument, options);
      }
export function useRequestsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<RequestsQuery, RequestsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<RequestsQuery, RequestsQueryVariables>(RequestsDocument, options);
        }
export function useRequestsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<RequestsQuery, RequestsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<RequestsQuery, RequestsQueryVariables>(RequestsDocument, options);
        }
export type RequestsQueryHookResult = ReturnType<typeof useRequestsQuery>;
export type RequestsLazyQueryHookResult = ReturnType<typeof useRequestsLazyQuery>;
export type RequestsSuspenseQueryHookResult = ReturnType<typeof useRequestsSuspenseQuery>;
export type RequestsQueryResult = Apollo.QueryResult<RequestsQuery, RequestsQueryVariables>;
export const ReviewsDocument = gql`
    query Reviews($propertyId: GraphQLStringOrFloat!, $limit: Int!, $offset: Int!) {
  reviews(
    filter: {property: {id: {_eq: $propertyId}}, status: {_eq: "published"}}
    limit: $limit
    offset: $offset
  ) {
    ...Review
  }
}
    ${ReviewFragmentDoc}`;

/**
 * __useReviewsQuery__
 *
 * To run a query within a React component, call `useReviewsQuery` and pass it any options that fit your needs.
 * When your component renders, `useReviewsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useReviewsQuery({
 *   variables: {
 *      propertyId: // value for 'propertyId'
 *      limit: // value for 'limit'
 *      offset: // value for 'offset'
 *   },
 * });
 */
export function useReviewsQuery(baseOptions: Apollo.QueryHookOptions<ReviewsQuery, ReviewsQueryVariables> & ({ variables: ReviewsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<ReviewsQuery, ReviewsQueryVariables>(ReviewsDocument, options);
      }
export function useReviewsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<ReviewsQuery, ReviewsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<ReviewsQuery, ReviewsQueryVariables>(ReviewsDocument, options);
        }
export function useReviewsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<ReviewsQuery, ReviewsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<ReviewsQuery, ReviewsQueryVariables>(ReviewsDocument, options);
        }
export type ReviewsQueryHookResult = ReturnType<typeof useReviewsQuery>;
export type ReviewsLazyQueryHookResult = ReturnType<typeof useReviewsLazyQuery>;
export type ReviewsSuspenseQueryHookResult = ReturnType<typeof useReviewsSuspenseQuery>;
export type ReviewsQueryResult = Apollo.QueryResult<ReviewsQuery, ReviewsQueryVariables>;
export const RoomsDocument = gql`
    query Rooms($propertyId: GraphQLStringOrFloat!, $limit: Int!, $offset: Int!, $year: GraphQLStringOrFloat!) {
  rooms(
    filter: {property_id: {id: {_eq: $propertyId}}}
    limit: $limit
    offset: $offset
  ) {
    ...Room
    prices(filter: {year: {_gte: $year}}) {
      price
      month
      year
    }
  }
}
    ${RoomFragmentDoc}`;

/**
 * __useRoomsQuery__
 *
 * To run a query within a React component, call `useRoomsQuery` and pass it any options that fit your needs.
 * When your component renders, `useRoomsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useRoomsQuery({
 *   variables: {
 *      propertyId: // value for 'propertyId'
 *      limit: // value for 'limit'
 *      offset: // value for 'offset'
 *      year: // value for 'year'
 *   },
 * });
 */
export function useRoomsQuery(baseOptions: Apollo.QueryHookOptions<RoomsQuery, RoomsQueryVariables> & ({ variables: RoomsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<RoomsQuery, RoomsQueryVariables>(RoomsDocument, options);
      }
export function useRoomsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<RoomsQuery, RoomsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<RoomsQuery, RoomsQueryVariables>(RoomsDocument, options);
        }
export function useRoomsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<RoomsQuery, RoomsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<RoomsQuery, RoomsQueryVariables>(RoomsDocument, options);
        }
export type RoomsQueryHookResult = ReturnType<typeof useRoomsQuery>;
export type RoomsLazyQueryHookResult = ReturnType<typeof useRoomsLazyQuery>;
export type RoomsSuspenseQueryHookResult = ReturnType<typeof useRoomsSuspenseQuery>;
export type RoomsQueryResult = Apollo.QueryResult<RoomsQuery, RoomsQueryVariables>;
export const CurrentRubricDocument = gql`
    query CurrentRubric($slug: String!) {
  rubrics {
    ...Rubric
  }
  rubric: rubrics(filter: {slug: {_eq: $slug}}) {
    name
    slug
    posts(limit: 8, sort: "created_at") {
      ...BlogPost
    }
    allPosts: posts {
      id
    }
  }
}
    ${RubricFragmentDoc}
${BlogPostFragmentDoc}`;

/**
 * __useCurrentRubricQuery__
 *
 * To run a query within a React component, call `useCurrentRubricQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentRubricQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentRubricQuery({
 *   variables: {
 *      slug: // value for 'slug'
 *   },
 * });
 */
export function useCurrentRubricQuery(baseOptions: Apollo.QueryHookOptions<CurrentRubricQuery, CurrentRubricQueryVariables> & ({ variables: CurrentRubricQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CurrentRubricQuery, CurrentRubricQueryVariables>(CurrentRubricDocument, options);
      }
export function useCurrentRubricLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CurrentRubricQuery, CurrentRubricQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CurrentRubricQuery, CurrentRubricQueryVariables>(CurrentRubricDocument, options);
        }
export function useCurrentRubricSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentRubricQuery, CurrentRubricQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CurrentRubricQuery, CurrentRubricQueryVariables>(CurrentRubricDocument, options);
        }
export type CurrentRubricQueryHookResult = ReturnType<typeof useCurrentRubricQuery>;
export type CurrentRubricLazyQueryHookResult = ReturnType<typeof useCurrentRubricLazyQuery>;
export type CurrentRubricSuspenseQueryHookResult = ReturnType<typeof useCurrentRubricSuspenseQuery>;
export type CurrentRubricQueryResult = Apollo.QueryResult<CurrentRubricQuery, CurrentRubricQueryVariables>;
export const BlogPageSeoDocument = gql`
    query BlogPageSeo {
  blog_page {
    seo {
      ...Seo
    }
  }
}
    ${SeoFragmentDoc}`;

/**
 * __useBlogPageSeoQuery__
 *
 * To run a query within a React component, call `useBlogPageSeoQuery` and pass it any options that fit your needs.
 * When your component renders, `useBlogPageSeoQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBlogPageSeoQuery({
 *   variables: {
 *   },
 * });
 */
export function useBlogPageSeoQuery(baseOptions?: Apollo.QueryHookOptions<BlogPageSeoQuery, BlogPageSeoQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<BlogPageSeoQuery, BlogPageSeoQueryVariables>(BlogPageSeoDocument, options);
      }
export function useBlogPageSeoLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<BlogPageSeoQuery, BlogPageSeoQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<BlogPageSeoQuery, BlogPageSeoQueryVariables>(BlogPageSeoDocument, options);
        }
export function useBlogPageSeoSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<BlogPageSeoQuery, BlogPageSeoQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<BlogPageSeoQuery, BlogPageSeoQueryVariables>(BlogPageSeoDocument, options);
        }
export type BlogPageSeoQueryHookResult = ReturnType<typeof useBlogPageSeoQuery>;
export type BlogPageSeoLazyQueryHookResult = ReturnType<typeof useBlogPageSeoLazyQuery>;
export type BlogPageSeoSuspenseQueryHookResult = ReturnType<typeof useBlogPageSeoSuspenseQuery>;
export type BlogPageSeoQueryResult = Apollo.QueryResult<BlogPageSeoQuery, BlogPageSeoQueryVariables>;
export const CurrentDirectionSeoDocument = gql`
    query CurrentDirectionSeo($slug: String!) {
  directions(filter: {slug: {_eq: $slug}}) {
    seo {
      ...Seo
    }
  }
}
    ${SeoFragmentDoc}`;

/**
 * __useCurrentDirectionSeoQuery__
 *
 * To run a query within a React component, call `useCurrentDirectionSeoQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentDirectionSeoQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentDirectionSeoQuery({
 *   variables: {
 *      slug: // value for 'slug'
 *   },
 * });
 */
export function useCurrentDirectionSeoQuery(baseOptions: Apollo.QueryHookOptions<CurrentDirectionSeoQuery, CurrentDirectionSeoQueryVariables> & ({ variables: CurrentDirectionSeoQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CurrentDirectionSeoQuery, CurrentDirectionSeoQueryVariables>(CurrentDirectionSeoDocument, options);
      }
export function useCurrentDirectionSeoLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CurrentDirectionSeoQuery, CurrentDirectionSeoQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CurrentDirectionSeoQuery, CurrentDirectionSeoQueryVariables>(CurrentDirectionSeoDocument, options);
        }
export function useCurrentDirectionSeoSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentDirectionSeoQuery, CurrentDirectionSeoQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CurrentDirectionSeoQuery, CurrentDirectionSeoQueryVariables>(CurrentDirectionSeoDocument, options);
        }
export type CurrentDirectionSeoQueryHookResult = ReturnType<typeof useCurrentDirectionSeoQuery>;
export type CurrentDirectionSeoLazyQueryHookResult = ReturnType<typeof useCurrentDirectionSeoLazyQuery>;
export type CurrentDirectionSeoSuspenseQueryHookResult = ReturnType<typeof useCurrentDirectionSeoSuspenseQuery>;
export type CurrentDirectionSeoQueryResult = Apollo.QueryResult<CurrentDirectionSeoQuery, CurrentDirectionSeoQueryVariables>;
export const CurrentPostSeoDocument = gql`
    query CurrentPostSeo($slug: String!) {
  posts(filter: {slug: {_eq: $slug}}) {
    seo {
      ...Seo
    }
  }
}
    ${SeoFragmentDoc}`;

/**
 * __useCurrentPostSeoQuery__
 *
 * To run a query within a React component, call `useCurrentPostSeoQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentPostSeoQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentPostSeoQuery({
 *   variables: {
 *      slug: // value for 'slug'
 *   },
 * });
 */
export function useCurrentPostSeoQuery(baseOptions: Apollo.QueryHookOptions<CurrentPostSeoQuery, CurrentPostSeoQueryVariables> & ({ variables: CurrentPostSeoQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CurrentPostSeoQuery, CurrentPostSeoQueryVariables>(CurrentPostSeoDocument, options);
      }
export function useCurrentPostSeoLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CurrentPostSeoQuery, CurrentPostSeoQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CurrentPostSeoQuery, CurrentPostSeoQueryVariables>(CurrentPostSeoDocument, options);
        }
export function useCurrentPostSeoSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentPostSeoQuery, CurrentPostSeoQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CurrentPostSeoQuery, CurrentPostSeoQueryVariables>(CurrentPostSeoDocument, options);
        }
export type CurrentPostSeoQueryHookResult = ReturnType<typeof useCurrentPostSeoQuery>;
export type CurrentPostSeoLazyQueryHookResult = ReturnType<typeof useCurrentPostSeoLazyQuery>;
export type CurrentPostSeoSuspenseQueryHookResult = ReturnType<typeof useCurrentPostSeoSuspenseQuery>;
export type CurrentPostSeoQueryResult = Apollo.QueryResult<CurrentPostSeoQuery, CurrentPostSeoQueryVariables>;
export const CurrentPropertySeoDocument = gql`
    query CurrentPropertySeo($slug: String!, $now: String!) {
  properties(filter: {slug: {_eq: $slug}, paid_until: {_gte: $now}}) {
    seo {
      ...Seo
    }
  }
}
    ${SeoFragmentDoc}`;

/**
 * __useCurrentPropertySeoQuery__
 *
 * To run a query within a React component, call `useCurrentPropertySeoQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentPropertySeoQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentPropertySeoQuery({
 *   variables: {
 *      slug: // value for 'slug'
 *      now: // value for 'now'
 *   },
 * });
 */
export function useCurrentPropertySeoQuery(baseOptions: Apollo.QueryHookOptions<CurrentPropertySeoQuery, CurrentPropertySeoQueryVariables> & ({ variables: CurrentPropertySeoQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CurrentPropertySeoQuery, CurrentPropertySeoQueryVariables>(CurrentPropertySeoDocument, options);
      }
export function useCurrentPropertySeoLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CurrentPropertySeoQuery, CurrentPropertySeoQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CurrentPropertySeoQuery, CurrentPropertySeoQueryVariables>(CurrentPropertySeoDocument, options);
        }
export function useCurrentPropertySeoSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentPropertySeoQuery, CurrentPropertySeoQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CurrentPropertySeoQuery, CurrentPropertySeoQueryVariables>(CurrentPropertySeoDocument, options);
        }
export type CurrentPropertySeoQueryHookResult = ReturnType<typeof useCurrentPropertySeoQuery>;
export type CurrentPropertySeoLazyQueryHookResult = ReturnType<typeof useCurrentPropertySeoLazyQuery>;
export type CurrentPropertySeoSuspenseQueryHookResult = ReturnType<typeof useCurrentPropertySeoSuspenseQuery>;
export type CurrentPropertySeoQueryResult = Apollo.QueryResult<CurrentPropertySeoQuery, CurrentPropertySeoQueryVariables>;
export const CurrentRubricSeoDocument = gql`
    query CurrentRubricSeo($slug: String!) {
  rubrics(filter: {slug: {_eq: $slug}}) {
    seo {
      ...Seo
    }
  }
}
    ${SeoFragmentDoc}`;

/**
 * __useCurrentRubricSeoQuery__
 *
 * To run a query within a React component, call `useCurrentRubricSeoQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentRubricSeoQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentRubricSeoQuery({
 *   variables: {
 *      slug: // value for 'slug'
 *   },
 * });
 */
export function useCurrentRubricSeoQuery(baseOptions: Apollo.QueryHookOptions<CurrentRubricSeoQuery, CurrentRubricSeoQueryVariables> & ({ variables: CurrentRubricSeoQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CurrentRubricSeoQuery, CurrentRubricSeoQueryVariables>(CurrentRubricSeoDocument, options);
      }
export function useCurrentRubricSeoLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CurrentRubricSeoQuery, CurrentRubricSeoQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CurrentRubricSeoQuery, CurrentRubricSeoQueryVariables>(CurrentRubricSeoDocument, options);
        }
export function useCurrentRubricSeoSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentRubricSeoQuery, CurrentRubricSeoQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CurrentRubricSeoQuery, CurrentRubricSeoQueryVariables>(CurrentRubricSeoDocument, options);
        }
export type CurrentRubricSeoQueryHookResult = ReturnType<typeof useCurrentRubricSeoQuery>;
export type CurrentRubricSeoLazyQueryHookResult = ReturnType<typeof useCurrentRubricSeoLazyQuery>;
export type CurrentRubricSeoSuspenseQueryHookResult = ReturnType<typeof useCurrentRubricSeoSuspenseQuery>;
export type CurrentRubricSeoQueryResult = Apollo.QueryResult<CurrentRubricSeoQuery, CurrentRubricSeoQueryVariables>;
export const HomePageSeoDocument = gql`
    query HomePageSeo {
  home_page {
    seo {
      ...Seo
    }
  }
}
    ${SeoFragmentDoc}`;

/**
 * __useHomePageSeoQuery__
 *
 * To run a query within a React component, call `useHomePageSeoQuery` and pass it any options that fit your needs.
 * When your component renders, `useHomePageSeoQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useHomePageSeoQuery({
 *   variables: {
 *   },
 * });
 */
export function useHomePageSeoQuery(baseOptions?: Apollo.QueryHookOptions<HomePageSeoQuery, HomePageSeoQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<HomePageSeoQuery, HomePageSeoQueryVariables>(HomePageSeoDocument, options);
      }
export function useHomePageSeoLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<HomePageSeoQuery, HomePageSeoQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<HomePageSeoQuery, HomePageSeoQueryVariables>(HomePageSeoDocument, options);
        }
export function useHomePageSeoSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<HomePageSeoQuery, HomePageSeoQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<HomePageSeoQuery, HomePageSeoQueryVariables>(HomePageSeoDocument, options);
        }
export type HomePageSeoQueryHookResult = ReturnType<typeof useHomePageSeoQuery>;
export type HomePageSeoLazyQueryHookResult = ReturnType<typeof useHomePageSeoLazyQuery>;
export type HomePageSeoSuspenseQueryHookResult = ReturnType<typeof useHomePageSeoSuspenseQuery>;
export type HomePageSeoQueryResult = Apollo.QueryResult<HomePageSeoQuery, HomePageSeoQueryVariables>;
export const FavoritePropertiesDocument = gql`
    query FavoriteProperties($ids: [GraphQLStringOrFloat!]!, $year: GraphQLStringOrFloat!, $month: GraphQLStringOrFloat!, $now: String!) {
  properties(filter: {id: {_in: $ids}, paid_until: {_gte: $now}}) {
    ...Property
    prices(
      filter: {year: {_eq: $year}, month: {_eq: $month}}
      sort: "price"
      limit: 1
    ) {
      price
    }
  }
}
    ${PropertyFragmentDoc}`;

/**
 * __useFavoritePropertiesQuery__
 *
 * To run a query within a React component, call `useFavoritePropertiesQuery` and pass it any options that fit your needs.
 * When your component renders, `useFavoritePropertiesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFavoritePropertiesQuery({
 *   variables: {
 *      ids: // value for 'ids'
 *      year: // value for 'year'
 *      month: // value for 'month'
 *      now: // value for 'now'
 *   },
 * });
 */
export function useFavoritePropertiesQuery(baseOptions: Apollo.QueryHookOptions<FavoritePropertiesQuery, FavoritePropertiesQueryVariables> & ({ variables: FavoritePropertiesQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<FavoritePropertiesQuery, FavoritePropertiesQueryVariables>(FavoritePropertiesDocument, options);
      }
export function useFavoritePropertiesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<FavoritePropertiesQuery, FavoritePropertiesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<FavoritePropertiesQuery, FavoritePropertiesQueryVariables>(FavoritePropertiesDocument, options);
        }
export function useFavoritePropertiesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FavoritePropertiesQuery, FavoritePropertiesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<FavoritePropertiesQuery, FavoritePropertiesQueryVariables>(FavoritePropertiesDocument, options);
        }
export type FavoritePropertiesQueryHookResult = ReturnType<typeof useFavoritePropertiesQuery>;
export type FavoritePropertiesLazyQueryHookResult = ReturnType<typeof useFavoritePropertiesLazyQuery>;
export type FavoritePropertiesSuspenseQueryHookResult = ReturnType<typeof useFavoritePropertiesSuspenseQuery>;
export type FavoritePropertiesQueryResult = Apollo.QueryResult<FavoritePropertiesQuery, FavoritePropertiesQueryVariables>;
export const AccountDashboardDocument = gql`
    query AccountDashboard($filter: properties_filter!, $userEmail: String!, $year: GraphQLStringOrFloat!, $month: GraphQLStringOrFloat!, $day: GraphQLStringOrFloat!) {
  dashboard: properties(filter: $filter, limit: 1, sort: "created_at") {
    created_at_func {
      year
      month
      day
    }
    id
    name
    poster {
      ...Image
    }
    category {
      name_singular
    }
    location {
      full_address
    }
    requests(filter: {status: {_eq: "published"}}, sort: "created_at", limit: 10) {
      ...Request
    }
    allRequests: requests(filter: {status: {_eq: "published"}}) {
      id
    }
    reviews(filter: {status: {_eq: "published"}}, limit: 5, sort: "created_at") {
      ...Review
    }
    allReviews: reviews(filter: {status: {_eq: "published"}}) {
      id
    }
    views(
      filter: {viewed_at_func: {month: {_eq: $month}, day: {_eq: $day}, year: {_eq: $year}}}
    ) {
      ...View
    }
    views_func {
      count
    }
  }
  properties(filter: {owner: {email: {_eq: $userEmail}}}, sort: "created_at") {
    id
    name
    category {
      name_singular
    }
  }
}
    ${ImageFragmentDoc}
${RequestFragmentDoc}
${ReviewFragmentDoc}
${ViewFragmentDoc}`;

/**
 * __useAccountDashboardQuery__
 *
 * To run a query within a React component, call `useAccountDashboardQuery` and pass it any options that fit your needs.
 * When your component renders, `useAccountDashboardQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAccountDashboardQuery({
 *   variables: {
 *      filter: // value for 'filter'
 *      userEmail: // value for 'userEmail'
 *      year: // value for 'year'
 *      month: // value for 'month'
 *      day: // value for 'day'
 *   },
 * });
 */
export function useAccountDashboardQuery(baseOptions: Apollo.QueryHookOptions<AccountDashboardQuery, AccountDashboardQueryVariables> & ({ variables: AccountDashboardQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AccountDashboardQuery, AccountDashboardQueryVariables>(AccountDashboardDocument, options);
      }
export function useAccountDashboardLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AccountDashboardQuery, AccountDashboardQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AccountDashboardQuery, AccountDashboardQueryVariables>(AccountDashboardDocument, options);
        }
export function useAccountDashboardSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AccountDashboardQuery, AccountDashboardQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AccountDashboardQuery, AccountDashboardQueryVariables>(AccountDashboardDocument, options);
        }
export type AccountDashboardQueryHookResult = ReturnType<typeof useAccountDashboardQuery>;
export type AccountDashboardLazyQueryHookResult = ReturnType<typeof useAccountDashboardLazyQuery>;
export type AccountDashboardSuspenseQueryHookResult = ReturnType<typeof useAccountDashboardSuspenseQuery>;
export type AccountDashboardQueryResult = Apollo.QueryResult<AccountDashboardQuery, AccountDashboardQueryVariables>;
export const AccountPaymentDocument = gql`
    query AccountPayment($userEmail: String!, $offset: Int!) {
  properties(
    filter: {owner: {email: {_eq: $userEmail}}}
    offset: $offset
    limit: 20
    sort: "created_at"
  ) {
    ...AccountProperty
  }
  allProperties: properties(
    filter: {owner: {email: {_eq: $userEmail}}}
    sort: "created_at"
  ) {
    id
  }
}
    ${AccountPropertyFragmentDoc}`;

/**
 * __useAccountPaymentQuery__
 *
 * To run a query within a React component, call `useAccountPaymentQuery` and pass it any options that fit your needs.
 * When your component renders, `useAccountPaymentQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAccountPaymentQuery({
 *   variables: {
 *      userEmail: // value for 'userEmail'
 *      offset: // value for 'offset'
 *   },
 * });
 */
export function useAccountPaymentQuery(baseOptions: Apollo.QueryHookOptions<AccountPaymentQuery, AccountPaymentQueryVariables> & ({ variables: AccountPaymentQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AccountPaymentQuery, AccountPaymentQueryVariables>(AccountPaymentDocument, options);
      }
export function useAccountPaymentLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AccountPaymentQuery, AccountPaymentQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AccountPaymentQuery, AccountPaymentQueryVariables>(AccountPaymentDocument, options);
        }
export function useAccountPaymentSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AccountPaymentQuery, AccountPaymentQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AccountPaymentQuery, AccountPaymentQueryVariables>(AccountPaymentDocument, options);
        }
export type AccountPaymentQueryHookResult = ReturnType<typeof useAccountPaymentQuery>;
export type AccountPaymentLazyQueryHookResult = ReturnType<typeof useAccountPaymentLazyQuery>;
export type AccountPaymentSuspenseQueryHookResult = ReturnType<typeof useAccountPaymentSuspenseQuery>;
export type AccountPaymentQueryResult = Apollo.QueryResult<AccountPaymentQuery, AccountPaymentQueryVariables>;
export const AccountPricesDocument = gql`
    query AccountPrices($filter: properties_filter!, $userEmail: String!, $year: GraphQLStringOrFloat!, $currentMonth: GraphQLStringOrFloat!) {
  dashboard: properties(filter: $filter, limit: 1, sort: "created_at") {
    id
    rooms {
      id
      name
      prices(
        filter: {_and: [{year: {_eq: $year}}, {month: {_gte: $currentMonth}}]}
        sort: ["year", "month"]
      ) {
        price
        month
        year
      }
    }
  }
  properties(filter: {owner: {email: {_eq: $userEmail}}}, sort: "created_at") {
    id
    name
    category {
      name_singular
    }
  }
}
    `;

/**
 * __useAccountPricesQuery__
 *
 * To run a query within a React component, call `useAccountPricesQuery` and pass it any options that fit your needs.
 * When your component renders, `useAccountPricesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAccountPricesQuery({
 *   variables: {
 *      filter: // value for 'filter'
 *      userEmail: // value for 'userEmail'
 *      year: // value for 'year'
 *      currentMonth: // value for 'currentMonth'
 *   },
 * });
 */
export function useAccountPricesQuery(baseOptions: Apollo.QueryHookOptions<AccountPricesQuery, AccountPricesQueryVariables> & ({ variables: AccountPricesQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AccountPricesQuery, AccountPricesQueryVariables>(AccountPricesDocument, options);
      }
export function useAccountPricesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AccountPricesQuery, AccountPricesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AccountPricesQuery, AccountPricesQueryVariables>(AccountPricesDocument, options);
        }
export function useAccountPricesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AccountPricesQuery, AccountPricesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AccountPricesQuery, AccountPricesQueryVariables>(AccountPricesDocument, options);
        }
export type AccountPricesQueryHookResult = ReturnType<typeof useAccountPricesQuery>;
export type AccountPricesLazyQueryHookResult = ReturnType<typeof useAccountPricesLazyQuery>;
export type AccountPricesSuspenseQueryHookResult = ReturnType<typeof useAccountPricesSuspenseQuery>;
export type AccountPricesQueryResult = Apollo.QueryResult<AccountPricesQuery, AccountPricesQueryVariables>;
export const AccountRequestsDocument = gql`
    query AccountRequests($userPhone: String!, $status: String!, $offset: Int!) {
  requests(
    filter: {phone: {_eq: $userPhone}, status: {_eq: $status}}
    sort: "created_at"
    limit: 10
    offset: $offset
  ) {
    ...Request
  }
  allRequests: requests(
    filter: {phone: {_eq: $userPhone}, status: {_eq: $status}}
  ) {
    id
  }
}
    ${RequestFragmentDoc}`;

/**
 * __useAccountRequestsQuery__
 *
 * To run a query within a React component, call `useAccountRequestsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAccountRequestsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAccountRequestsQuery({
 *   variables: {
 *      userPhone: // value for 'userPhone'
 *      status: // value for 'status'
 *      offset: // value for 'offset'
 *   },
 * });
 */
export function useAccountRequestsQuery(baseOptions: Apollo.QueryHookOptions<AccountRequestsQuery, AccountRequestsQueryVariables> & ({ variables: AccountRequestsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AccountRequestsQuery, AccountRequestsQueryVariables>(AccountRequestsDocument, options);
      }
export function useAccountRequestsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AccountRequestsQuery, AccountRequestsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AccountRequestsQuery, AccountRequestsQueryVariables>(AccountRequestsDocument, options);
        }
export function useAccountRequestsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AccountRequestsQuery, AccountRequestsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AccountRequestsQuery, AccountRequestsQueryVariables>(AccountRequestsDocument, options);
        }
export type AccountRequestsQueryHookResult = ReturnType<typeof useAccountRequestsQuery>;
export type AccountRequestsLazyQueryHookResult = ReturnType<typeof useAccountRequestsLazyQuery>;
export type AccountRequestsSuspenseQueryHookResult = ReturnType<typeof useAccountRequestsSuspenseQuery>;
export type AccountRequestsQueryResult = Apollo.QueryResult<AccountRequestsQuery, AccountRequestsQueryVariables>;
export const AccountReviewsDocument = gql`
    query AccountReviews($filter: properties_filter!, $userEmail: String!, $offset: Int!) {
  dashboard: properties(filter: $filter, limit: 1, sort: "created_at") {
    id
    reviews(
      filter: {status: {_eq: "published"}}
      limit: 10
      sort: "created_at"
      offset: $offset
    ) {
      ...Review
    }
    allReviews: reviews(filter: {status: {_eq: "published"}}) {
      id
    }
  }
  properties(filter: {owner: {email: {_eq: $userEmail}}}, sort: "created_at") {
    id
    name
    category {
      name_singular
    }
  }
}
    ${ReviewFragmentDoc}`;

/**
 * __useAccountReviewsQuery__
 *
 * To run a query within a React component, call `useAccountReviewsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAccountReviewsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAccountReviewsQuery({
 *   variables: {
 *      filter: // value for 'filter'
 *      userEmail: // value for 'userEmail'
 *      offset: // value for 'offset'
 *   },
 * });
 */
export function useAccountReviewsQuery(baseOptions: Apollo.QueryHookOptions<AccountReviewsQuery, AccountReviewsQueryVariables> & ({ variables: AccountReviewsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AccountReviewsQuery, AccountReviewsQueryVariables>(AccountReviewsDocument, options);
      }
export function useAccountReviewsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AccountReviewsQuery, AccountReviewsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AccountReviewsQuery, AccountReviewsQueryVariables>(AccountReviewsDocument, options);
        }
export function useAccountReviewsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<AccountReviewsQuery, AccountReviewsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<AccountReviewsQuery, AccountReviewsQueryVariables>(AccountReviewsDocument, options);
        }
export type AccountReviewsQueryHookResult = ReturnType<typeof useAccountReviewsQuery>;
export type AccountReviewsLazyQueryHookResult = ReturnType<typeof useAccountReviewsLazyQuery>;
export type AccountReviewsSuspenseQueryHookResult = ReturnType<typeof useAccountReviewsSuspenseQuery>;
export type AccountReviewsQueryResult = Apollo.QueryResult<AccountReviewsQuery, AccountReviewsQueryVariables>;
export const ViewsDocument = gql`
    query Views($filter: views_filter!) {
  views(filter: $filter) {
    ...View
  }
}
    ${ViewFragmentDoc}`;

/**
 * __useViewsQuery__
 *
 * To run a query within a React component, call `useViewsQuery` and pass it any options that fit your needs.
 * When your component renders, `useViewsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useViewsQuery({
 *   variables: {
 *      filter: // value for 'filter'
 *   },
 * });
 */
export function useViewsQuery(baseOptions: Apollo.QueryHookOptions<ViewsQuery, ViewsQueryVariables> & ({ variables: ViewsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<ViewsQuery, ViewsQueryVariables>(ViewsDocument, options);
      }
export function useViewsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<ViewsQuery, ViewsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<ViewsQuery, ViewsQueryVariables>(ViewsDocument, options);
        }
export function useViewsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<ViewsQuery, ViewsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<ViewsQuery, ViewsQueryVariables>(ViewsDocument, options);
        }
export type ViewsQueryHookResult = ReturnType<typeof useViewsQuery>;
export type ViewsLazyQueryHookResult = ReturnType<typeof useViewsLazyQuery>;
export type ViewsSuspenseQueryHookResult = ReturnType<typeof useViewsSuspenseQuery>;
export type ViewsQueryResult = Apollo.QueryResult<ViewsQuery, ViewsQueryVariables>;