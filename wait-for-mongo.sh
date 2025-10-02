#!/bin/sh
set -e

host="mongo"
port="27017"

until nc -z $host $port; do
  echo "Waiting for MongoDB at $host:$port..."
  sleep 2
done

echo "MongoDB is up - executing command"
exec "$@"
