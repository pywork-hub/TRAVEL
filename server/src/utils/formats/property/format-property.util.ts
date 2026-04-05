export const formatProperty = (property: any) => {
	return {
		id: property.id,
		name: property.name,
		description: property.description,
		arrival: property.arrival,
		departure: property.departure,
		accept_children: property.accept_children,
		accept_smoking: property.accept_smoking,
		accept_animals: property.accept_animals,
		prepayment: property.prepayment,
		cancellation_policy: property.cancellation_policy,
		location: property.locations,
		old_poster: property.directus_files_properties_posterTodirectus_files,
		old_banner: property.directus_files_properties_bannerTodirectus_files,
		old_files: property.properties_files.map((file) => file.directus_files),
		category: property.categories.id,
		direction: property.directions.id,
		features: property.properties_property_features_item.map(
			(feature) => feature.property_features_item?.id
		),
		accordions: property.accordions.map((accordion) => accordion),
		seo: property.seo_properties_seoToseo,
		rooms: property.rooms.map((room) => ({
			id: room.id,
			name: room.name,
			guests_count: room.guests_count,
			rooms_count: room.rooms_count,
			extra_beds_count: room.extra_beds_count,
			area: room.area,
			old_files: room.rooms_files.map((file) => file.directus_files),
			beds: room.rooms_beds.map((bed) => ({
				count: bed.count,
				bed: bed.bed,
			})),
			features: room.rooms_room_features_item.map(
				(feature) => feature.room_features_item?.id
			),
			prices: room.prices,
		})),
	}
}
