import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Alert, Image, TouchableOpacity } from 'react-native';
import Swiper from 'react-native-deck-swiper';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Sample movie data - you can replace this with real API data later
const sampleMovies = [
  {
    id: 1,
    title: "The Matrix",
    year: "1999",
    genre: "Sci-Fi, Action",
    rating: "8.7",
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    overview: "A computer programmer discovers that reality as he knows it is a simulation controlled by machines."
  },
  {
    id: 2,
    title: "Inception",
    year: "2010", 
    genre: "Sci-Fi, Thriller",
    rating: "8.8",
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    overview: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea."
  },
  {
    id: 3,
    title: "Interstellar",
    year: "2014",
    genre: "Sci-Fi, Drama", 
    rating: "8.6",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
  },
  {
    id: 4,
    title: "The Dark Knight",
    year: "2008",
    genre: "Action, Crime",
    rating: "9.0",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    overview: "When the menace known as the Joker wreaks havoc on Gotham, Batman must confront one of his greatest psychological tests."
  },
  {
    id: 5,
    title: "Pulp Fiction",
    year: "1994",
    genre: "Crime, Drama",
    rating: "8.9",
    poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    overview: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption."
  }
];

export default function SwipeScreen() {
  const [cardIndex, setCardIndex] = useState(0);
  const [likedMovies, setLikedMovies] = useState<any[]>([]);
  const [dislikedMovies, setDislikedMovies] = useState<any[]>([]);
  const swiperRef = useRef<any>(null);

  const onSwipedLeft = (cardIndex: number) => {
    const movie = sampleMovies[cardIndex];
    setDislikedMovies(prev => [...prev, movie]);
    console.log('Disliked:', movie.title);
  };

  const onSwipedRight = (cardIndex: number) => {
    const movie = sampleMovies[cardIndex];
    setLikedMovies(prev => [...prev, movie]);
    console.log('Liked:', movie.title);
  };

  const onSwipedAll = () => {
    setCardIndex(sampleMovies.length);
    Alert.alert(
      "All Done! 🎬", 
      `You liked ${likedMovies.length} movies and passed on ${dislikedMovies.length} movies.`,
      [
        { text: "See Results", onPress: () => console.log('Liked:', likedMovies) },
        { text: "Restart", onPress: () => {
          setCardIndex(0);
          setLikedMovies([]);
          setDislikedMovies([]);
        }}
      ]
    );
  };

  const renderCard = (movie: any, index: number) => {
    if (!movie) return null;

    return (
      <View style={styles.card}>
        <Image 
          source={{ uri: movie.poster }} 
          style={styles.moviePoster}
          resizeMode="cover"
        />
        <View style={styles.movieInfo}>
          <Text style={styles.movieTitle}>{movie.title}</Text>
          <Text style={styles.movieMeta}>{movie.year} • {movie.genre}</Text>
          <Text style={styles.movieRating}>⭐ {movie.rating}</Text>
          <Text style={styles.movieOverview} numberOfLines={3}>
            {movie.overview}
          </Text>
        </View>
      </View>
    );
  };

  const renderNoMoreCards = () => {
    return (
      <View style={styles.noMoreCards}>
        <Text style={styles.noMoreCardsText}>🎬</Text>
        <Text style={styles.noMoreCardsTitle}>No More Movies!</Text>
        <Text style={styles.noMoreCardsSubtitle}>
          You've reviewed all available movies
        </Text>
        <TouchableOpacity 
          style={styles.restartButton}
          onPress={() => {
            setCardIndex(0);
            setLikedMovies([]);
            setDislikedMovies([]);
          }}
        >
          <Text style={styles.restartButtonText}>Start Over</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🎬 CineCrush</Text>
        <Text style={styles.headerSubtitle}>Swipe right to like, left to pass</Text>
      </View>

      {/* Swiper */}
      <View style={styles.swiperContainer}>
        {cardIndex >= sampleMovies.length ? (
          renderNoMoreCards()
        ) : (
          <Swiper
            ref={swiperRef}
            cards={sampleMovies}
            renderCard={renderCard}
            onSwipedLeft={onSwipedLeft}
            onSwipedRight={onSwipedRight}
            onSwipedAll={onSwipedAll}
            cardIndex={cardIndex}
            backgroundColor="transparent"
            stackSize={3}
            stackSeparation={15}
            overlayLabels={{
              left: {
                title: 'PASS',
                style: {
                  label: {
                    backgroundColor: '#FF4458',
                    color: 'white',
                    fontSize: 24,
                    fontWeight: 'bold',
                    padding: 10,
                    borderRadius: 10,
                  },
                  wrapper: {
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    justifyContent: 'flex-start',
                    marginTop: 30,
                    marginLeft: -30,
                  }
                }
              },
              right: {
                title: 'LIKE',
                style: {
                  label: {
                    backgroundColor: '#4FC3F7',
                    color: 'white',
                    fontSize: 24,
                    fontWeight: 'bold',
                    padding: 10,
                    borderRadius: 10,
                  },
                  wrapper: {
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',
                    marginTop: 30,
                    marginLeft: 30,
                  }
                }
              }
            }}
            animateOverlayLabelsOpacity
            animateCardOpacity
            swipeBackCard
            disableBottomSwipe
            disableTopSwipe
            verticalSwipe={false}
          />
        )}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.passButton]}
          onPress={() => swiperRef.current?.swipeLeft()}
        >
          <Text style={styles.actionButtonText}>👎</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, styles.likeButton]}
          onPress={() => swiperRef.current?.swipeRight()}
        >
          <Text style={styles.actionButtonText}>❤️</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{likedMovies.length}</Text>
          <Text style={styles.statLabel}>Liked</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{dislikedMovies.length}</Text>
          <Text style={styles.statLabel}>Passed</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
  },
  swiperContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  card: {
    height: screenHeight * 0.65,
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
    overflow: 'hidden',
  },
  moviePoster: {
    width: '100%',
    height: '70%',
  },
  movieInfo: {
    padding: 20,
    flex: 1,
    justifyContent: 'space-between',
  },
  movieTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  movieMeta: {
    fontSize: 14,
    color: '#FF6B6B',
    marginBottom: 5,
  },
  movieRating: {
    fontSize: 16,
    color: '#FFD700',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  movieOverview: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 50,
    paddingVertical: 20,
    gap: 60,
  },
  actionButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  passButton: {
    backgroundColor: '#FF4458',
  },
  likeButton: {
    backgroundColor: '#4FC3F7',
  },
  actionButtonText: {
    fontSize: 24,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 40,
    gap: 50,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  noMoreCards: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    margin: 20,
  },
  noMoreCardsText: {
    fontSize: 60,
    marginBottom: 20,
  },
  noMoreCardsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  noMoreCardsSubtitle: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginBottom: 30,
  },
  restartButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  restartButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
