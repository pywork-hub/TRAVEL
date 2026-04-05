export interface IFeaturesItem {
	room_features_item_id?: {
		icon: string
		name: string
		group_id: {
			name: string
		}
	}
	property_features_item_id?: {
		icon: string
		name: string
		group_id: {
			name: string
		}
	}
}

export interface IFeatures {
	featureKey: 'property_features_item_id' | 'room_features_item_id'
	features: IFeaturesItem[]
}
