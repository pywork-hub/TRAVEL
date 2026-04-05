export const EDIT_PROPERTY_SELECT = {
	poster: true,
	banner: true,

	id: true,
	name: true,
	slug: true,
	description: true,
	arrival: true,
	departure: true,
	accept_children: true,
	accept_animals: true,
	accept_smoking: true,
	prepayment: true,
	cancellation_policy: true,
	locations: {
		select: {
			id: true,
			lat: true,
			lng: true,
			country: true,
			city: true,
			full_address: true,
		},
	},
	directus_files_properties_posterTodirectus_files: {
		select: {
			id: true,
			filename_disk: true,
		},
	},
	directus_files_properties_bannerTodirectus_files: {
		select: {
			id: true,
			filename_disk: true,
		},
	},
	properties_files: {
		select: {
			directus_files: {
				select: {
					id: true,
					filename_disk: true,
				},
			},
		},
	},
	categories: {
		select: {
			id: true,
		},
	},
	directions: {
		select: {
			id: true,
		},
	},
	properties_property_features_item: {
		select: {
			property_features_item: {
				select: {
					id: true,
				},
			},
		},
	},
	accordions: {
		select: {
			heading: true,
			description: true,
		},
	},
	seo_properties_seoToseo: {
		select: {
			title: true,
			description: true,
		},
	},
	rooms: {
		select: {
			id: true,
			name: true,
			rooms_files: {
				select: {
					directus_files: {
						select: {
							id: true,
							filename_disk: true,
						},
					},
				},
			},
			guests_count: true,
			rooms_count: true,
			extra_beds_count: true,
			area: true,
			rooms_beds: {
				select: {
					count: true,
					bed: true,
				},
			},
			rooms_room_features_item: {
				select: {
					room_features_item: {
						select: {
							id: true,
						},
					},
				},
			},
		},
	},
}
