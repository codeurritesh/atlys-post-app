import { useState } from "react";
import { CustomizeInputField, PostCard, type PostCardData } from "../../components/common";
import { useAuth, useLoginModal } from "../../contexts";
import styles from './styles.module.css'

const defaultPosts: PostCardData[] = [{
  date: new Date(Date.now() - 5 * 60 * 2000).toISOString(),
  authorName: 'Ritesh Verma',
  text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum modi sit tempora fuga commodi. Earum, nesciunt odit quis quod suscipit ipsum corrupti impedit odio culpa officiis optio consequuntur excepturi at quidem. Eos magnam quis nulla, adipisci sed ea quisquam repellendus."
}, {
  date: new Date(Date.now() - 5 * 60 * 3000).toISOString(),
  authorName: 'Abhay Singh',
  text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum modi sit tempora fuga commodi. Earum, nesciunt odit quis quod suscipit ipsum corrupti impedit odio culpa officiis optio consequuntur excepturi at quidem. Eos magnam quis nulla, adipisci sed ea quisquam repellendus."
},
]

export const HomePage = () => {
  const { user } = useAuth()
  const { validateLogin } = useLoginModal()
  const [posts, setPosts] = useState(defaultPosts)
  const [inputState, setInputState] = useState('')



  const handleCreateNewPost = () => {
    if (validateLogin()) {
      setPosts((prev) => [{ text: inputState, authorName: user?.userName || 'Ritesh Verma' }, ...prev])
      setInputState('')
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.innerWrapper}>
        <CustomizeInputField placeHolder="How are you feeling today? " onSubmit={handleCreateNewPost} onChange={setInputState} value={inputState} />
        {posts.map(postData => <PostCard {...postData} key={postData.authorName} />
        )}
      </div>
    </div>
  );
};
