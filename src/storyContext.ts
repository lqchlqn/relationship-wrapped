import { createContext, useContext } from 'react'

type StoryControls = { restart: () => void }

export const StoryContext = createContext<StoryControls>({ restart: () => {} })
export const useStory = () => useContext(StoryContext)
