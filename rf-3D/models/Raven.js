const mongoose = require('mongoose');

const ravenSchema = new mongoose.Schema({
  __v: {
    type: Number,
    select: false
  },
  title: {
    type: String,
    required: true,
    min: 2,
    max: 255
  },
  default: {
    firstScene: String,
    author: String,
    autoLoad: Boolean,
    type:{
        type: String
    },
    sceneFadeDuration: Number,
    showControls: Boolean
  },
  isDraft: {
    type: Boolean,
    default: false
  },
  scenes: [
    {
        id: String,
        title: String,
        panorama: String,
        panoramaId: String,
        type: {
          type: String
        },
        yaw: Number,
        pitch: Number,
        hotSpots: [
            {
                id: String,
                pitch: Number,
                yaw: Number,
                type: {
                    type: String,
                    default: 'scene',
                    enum: ['scene', 'info']
                },
                text: String,
                sceneId: String,
                rotate: Number,
                URL: String,
                cssClass: String,
                scale:{
                    type: Boolean,
                    default: false
                }
            }
        ]
    }
  ],
  sharePassword: {
    type: String,
    default: null,
    select: false
  },
  isPasswordProtected: {
    type: Boolean,
    default: false
  }
},{timestamps:true});

module.exports = mongoose.model('Raven', ravenSchema);
