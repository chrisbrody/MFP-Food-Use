import leeks from './leeks'

// Registry of all vegetables
export const vegetables = {
  leeks,
  // asparagus,  // future
  // rhubarb,    // future
}

// List of available vegetable IDs
export const availableVegetables = Object.keys(vegetables)

// Get a vegetable config by ID
export function getVegetable(id) {
  return vegetables[id] || null
}

// Get the best preservation path based on tools and time
export function getRecommendation(vegetable, tools, time) {
  const paths = Object.values(vegetable.paths)

  // Priority order: longer storage is better (freezer > fridge > immediate)
  const storagePriority = { freezer: 3, fridge: 2, plate: 1 }

  // Sort by: storage priority (desc), then minTime (desc)
  const sorted = paths.sort((a, b) => {
    const priorityDiff = (storagePriority[b.storage] || 0) - (storagePriority[a.storage] || 0)
    if (priorityDiff !== 0) return priorityDiff
    return b.minTime - a.minTime
  })

  for (const path of sorted) {
    // Check if user has enough time
    if (time < path.minTime) continue

    // Check if user has required tools
    const hasTools = Object.entries(path.requires).every(
      ([tool, required]) => !required || tools[tool]
    )

    if (hasTools) return path
  }

  // Fallback: try useToday, then fridge, then first available
  if (vegetable.paths.useToday) return vegetable.paths.useToday
  if (vegetable.paths.fridge) return vegetable.paths.fridge
  return paths[0]
}
