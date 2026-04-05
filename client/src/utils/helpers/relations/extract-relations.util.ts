export const extractRelations = (content: any[]) => {
	const relations: string[] = []

	const walk = (node: any) => {
		if (node.type === 'relation-block' && node.attrs?.id) {
			relations.push(node.attrs.id)
		}
		if (node.content) node.content.forEach(walk)
	}

	content.forEach(walk)

	return relations
}
